import fs from "node:fs";
import path from "node:path";

export function getLicense(cwd, name) {
  const p = path.join(cwd, "node_modules", name, "package.json");
  if (!fs.existsSync(p)) return null;
  try { return JSON.parse(fs.readFileSync(p, "utf8")).license || "UNKNOWN"; } catch { return "UNKNOWN"; }
}

export function listLicenses(cwd) {
  const pkgPath = path.join(cwd, "package.json");
  if (!fs.existsSync(pkgPath)) return null;
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const deps = Object.keys({ ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) });
  return deps.map((name) => ({ name, license: getLicense(cwd, name) }));
}

function main(argv) {
  const cwd = argv.includes("--cwd") ? argv[argv.indexOf("--cwd") + 1] : process.cwd();
  const list = listLicenses(cwd);
  if (!list) { console.log("No package.json found."); process.exit(1); }
  if (list.length === 0) { console.log("No dependencies."); return { list }; }
  for (const d of list) console.log(`${d.name}: ${d.license}`);
  const unknown = list.filter((d) => !d.license || d.license === "UNKNOWN");
  if (unknown.length) console.log(`\n${unknown.length} unknown license(s).`);
  return { list };
}

export { main };
export default main;
