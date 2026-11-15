import fs from "fs";
import path from "path";

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (!fullPath.includes("node_modules") && !fullPath.includes(".next")) {
        results = results.concat(walk(fullPath));
      }
    } else if (fullPath.endsWith(".tsx") || fullPath.endsWith(".ts")) {
      results.push(fullPath);
    }
  }
  return results;
}

const files = walk("c:/Users/Abrar_Jamil/Music/two lady/frontend");
for (const f of files) {
  const content = fs.readFileSync(f, "utf8");
  const lines = content.split("\n");
  lines.forEach((line, idx) => {
    if (line.includes("`/${") || line.includes('"/${')) {
      console.log(`${f}:${idx + 1} -> ${line.trim()}`);
    }
  });
}

