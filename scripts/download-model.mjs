// Haalt de twee Z-Anatomy-FBX-bestanden op naar model-bron/ (git-ignored).
// Bron: https://github.com/LluisV/Z-Anatomy (CC BY-SA 4.0)
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const REPO = "https://github.com/LluisV/Z-Anatomy";
const BESTANDEN = [
  "Resources/Models/FBX/MuscularSystem100.fbx",
  "Resources/Models/FBX/SkeletalSystem100.fbx",
];
const DOEL = "model-bron";

mkdirSync(DOEL, { recursive: true });
if (BESTANDEN.every((b) => existsSync(join(DOEL, b.split("/").pop())))) {
  console.log("model-bron/ is al compleet, niets te doen.");
  process.exit(0);
}

const tmp = mkdtempSync(join(tmpdir(), "z-anatomy-"));
const git = (...args) => execFileSync("git", args, { cwd: tmp, stdio: "inherit" });
try {
  git("clone", "--depth", "1", "--filter=blob:none", "--sparse", "--no-checkout", REPO, ".");
  git("sparse-checkout", "set", "--no-cone", ...BESTANDEN);
  git("checkout");
  for (const b of BESTANDEN) {
    const naam = b.split("/").pop();
    copyFileSync(join(tmp, b), join(DOEL, naam));
    console.log(`${naam}: ${(statSync(join(DOEL, naam)).size / 1e6).toFixed(1)} MB`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
