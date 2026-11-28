import fs from "node:fs";

if (process.env.GITHUB_EVENT_NAME !== "pull_request") {
  console.log("PR metadata policy applies on pull requests; document checks run on every event.");
  process.exit(0);
}
const pr = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, "utf8")).pull_request;
const policy = JSON.parse(fs.readFileSync("config/documentation.json", "utf8"));
const errors = [];
if (pr.user.login !== policy.maintainer) errors.push("External contributions are currently closed.");
if (!/^(docs|fix|chore|ci)(\([a-z-]+\))?: .+/.test(pr.title) || pr.title.length > 72) {
  errors.push("Use a docs/fix/chore/ci conventional title, at most 72 characters.");
}
const sections = new Map((pr.body ?? "").split(/^## /m).slice(1).map((part) => {
  const [title, ...lines] = part.split("\n");
  return [title.trim(), lines.join("\n").trim()];
}));
for (const section of ["Scope", "Acceptance", "Exclusions", "Validation", "Compatibility"]) {
  if (!sections.get(section)) errors.push(`Missing nonempty PR section: ${section}`);
}
const issue = (pr.body ?? "").match(/\b(?:Closes|Fixes|Resolves) #(\d+)\b/i);
if (!issue) errors.push("Reference a real repository issue with Closes #N.");
else {
  const response = await fetch(`https://api.github.com/repos/${policy.repository}/issues/${issue[1]}`, {
    headers: { Authorization: `Bearer ${process.env.GH_TOKEN}`, Accept: "application/vnd.github+json" },
  });
  if (!response.ok) errors.push(`Linked issue lookup failed: HTTP ${response.status}`);
  else if ((await response.json()).pull_request) errors.push("Link an issue, not another PR.");
}
if (errors.length) {
  for (const error of errors) console.error(error);
  process.exitCode = 1;
} else console.log("Maintainer, title, PR sections and linked issue passed.");
