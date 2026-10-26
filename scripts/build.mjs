import { cp, rm } from "node:fs/promises";
// 站点文件位于项目根目录（无 public 子目录），只复制上线需要的文件到 dist。
const items = [
  "index.html",
  "app.js",
  "renderer.js",
  "gestures.js",
  "style.css",
  "_headers",
  "vendor",
];
await rm("dist", { recursive: true, force: true });
for (const item of items) await cp(item, "dist/" + item, { recursive: true });
console.log("Static website ready in dist/");
