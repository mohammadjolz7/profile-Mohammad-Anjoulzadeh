// Lists placeholders you still need to replace: [bracketed text] in content and example.com / your-username links.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["content"];
const hits = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(json|ts|md)$/.test(name)) scan(p);
  }
};
const scan = (file) =>
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (/"\s*\[[^\]]+\]/.test(line) || /example\.com|your-username|your-channel/.test(line)) hits.push(`${file}:${i + 1}  ${line.trim().slice(0, 90)}`);
    });
roots.forEach(walk);

console.log(hits.length ? `${hits.length} placeholder(s) left:\n\n${hits.join("\n")}` : "No placeholders found.");
