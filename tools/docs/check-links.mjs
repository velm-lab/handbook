import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import MarkdownIt from "markdown-it";
import GithubSlugger from "github-slugger";
import { parseFragment } from "parse5";

const parser = new MarkdownIt({ html: true });

function htmlLinks(text) {
  const links = [];
  function visit(node) {
    for (const attr of node.attrs ?? []) {
      if (["href", "src"].includes(attr.name)) links.push(attr.value);
    }
    for (const child of node.childNodes ?? []) visit(child);
  }
  visit(parseFragment(text));
  return links;
}

function inspectMarkdown(text) {
  const links = [];
  const anchors = new Set();
  const slugger = new GithubSlugger();
  const tokens = parser.parse(text, {});
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.type === "heading_open") {
      anchors.add(slugger.slug(tokens[i + 1].content));
    }
    if (["html_inline", "html_block"].includes(token.type)) {
      links.push(...htmlLinks(token.content));
    }
    for (const child of token.children ?? []) {
      if (child.type === "link_open") links.push(child.attrGet("href"));
      if (child.type === "image") links.push(child.attrGet("src"));
      if (child.type === "html_inline") links.push(...htmlLinks(child.content));
    }
  }
  return { links, anchors };
}

export function checkLinks(root, files, repository) {
  root = fs.realpathSync(root);
  const errors = [];
  const known = new Set(files);
  const documents = new Map(files.filter((f) => f.endsWith(".md")).map((f) =>
    [f, inspectMarkdown(fs.readFileSync(path.join(root, f), "utf8"))]));
  for (const [source, doc] of documents) {
    for (const link of doc.links) {
      let value = link;
      const prefix = `https://raw.githubusercontent.com/${repository}/main/`;
      let fromRoot = false;
      if (value.startsWith(prefix)) {
        value = value.slice(prefix.length);
        fromRoot = true;
      } else if (/^(https?:|mailto:)/i.test(value)) {
        // Network availability is deliberately not a merge requirement.
        continue;
      } else if (/^[a-z][a-z\d+.-]*:/i.test(value) || value.startsWith("//")) {
        errors.push(`${source}: unsupported link scheme: ${value}`);
        continue;
      }
      try {
        const [pathname, fragment] = value.split("#", 2);
        const decoded = decodeURIComponent(pathname.split("?", 1)[0]);
        const target = decoded
          ? path.posix.normalize(path.posix.join(fromRoot ? "" : path.posix.dirname(source), decoded))
          : source;
        const absolute = path.resolve(root, target);
        if (decoded.startsWith("/") || !absolute.startsWith(path.resolve(root) + path.sep)) {
          throw new Error("path escapes repository");
        }
        const directory = files.some((f) => f.startsWith(target.replace(/\/$/, "") + "/"));
        if (!known.has(target) && !directory) throw new Error(`missing tracked target ${target}`);
        if (known.has(target)) {
          const real = fs.realpathSync(absolute);
          if (!real.startsWith(path.resolve(root) + path.sep)) throw new Error("symlink escapes repository");
        }
        if (fragment && documents.has(target)
            && !documents.get(target).anchors.has(decodeURIComponent(fragment))) {
          throw new Error(`missing heading ${target}#${fragment}`);
        }
      } catch (error) {
        errors.push(`${source}: ${link}: ${error.message}`);
      }
    }
  }
  return errors;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = process.cwd();
  const files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
    { encoding: "utf8" }).split("\0").filter(Boolean);
  const repository = JSON.parse(fs.readFileSync("config/documentation.json", "utf8")).repository;
  const errors = checkLinks(root, files, repository);
  for (const error of errors) console.error(error);
  if (errors.length) process.exitCode = 1;
  else console.log(`Local document/image/heading links passed (${files.length} files).`);
}
