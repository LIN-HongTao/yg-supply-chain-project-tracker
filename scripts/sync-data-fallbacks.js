const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const dataDir = path.join(root, "data");

const packages = [
  ["app-data", "ITG_APP_DATA"],
  ["project-tracker-data", "PROJECT_TRACKER_INITIAL_DATA"],
  ["honor-room-data", "HONOR_ROOM_INITIAL_DATA"],
];

for (const [name, globalName] of packages) {
  const jsonPath = path.join(dataDir, `${name}.json`);
  const jsPath = path.join(dataDir, `${name}.js`);
  const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  const output = [
    `// Generated from ${name}.json for file:// preview fallback.`,
    `window.${globalName} = ${JSON.stringify(data, null, 2)};`,
    "",
  ].join("\n");

  fs.writeFileSync(jsPath, output, "utf8");
  console.log(`synced ${path.relative(root, jsPath)}`);
}
