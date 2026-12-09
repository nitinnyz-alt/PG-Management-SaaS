const { execFileSync } = require("node:child_process");
const git = (...args) => execFileSync("git", args, { maxBuffer: 32 * 1024 * 1024 });
const denied = /(?:^|\/)(?:data|private|(?:pg-)?uploads?|backups?|reports?|node_modules|\.pg-private|\.npm-cache|\.tmp[^/]*)(?:\/|$)|(?:^|\/)(?:auth\.json(?:\..*)?|\.env(?:\..*)?)$|\.(?:log|pdf|xlsx?|docx?|zip|bak|pem|pfx|key|pgdump|sqlite|png|jpe?g|webp)$/i;
const secret = /-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|(?:AKIA|ASIA)[A-Z0-9]{16}|sk_(?:live|test)_[A-Za-z0-9]{16,})\b|\bpostgres(?:ql)?:\/\/[^\s:@]+:[^\s@]+@/i;
const paths = git("diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z").toString().split("\0").filter(Boolean);
const blocked = paths.filter(path => (path !== ".env.example" && denied.test(path)) ||
  secret.test(git("show", ":" + path).toString("utf8")));
if (blocked.length) {
  console.error("Private-data guard rejected staged paths (contents not displayed):");
  blocked.forEach(path => console.error(JSON.stringify(path)));
  process.exitCode = 1;
} else {
  console.log(`Private-data guard checked ${paths.length} staged files.`);
}
