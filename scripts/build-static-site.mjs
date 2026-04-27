import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { assessmentPolicy, buildCurriculum, buildDemoProfile, teacherFeatures } from "../src/data/curriculum.js";
import { placementBands, placementQuizQuestions } from "../src/data/placement-quiz.js";
import { intakeDataFields, policySummary, researchSources, researchSummary } from "../src/data/research.js";
import { buildDemoPlacement } from "../src/services/placement-service.js";
import { createProgressFromPlacement } from "../src/services/progression-service.js";

const currentFilePath = fileURLToPath(import.meta.url);
const scriptsDir = dirname(currentFilePath);
const projectRoot = join(scriptsDir, "..");
const publicDir = join(projectRoot, "public");
const distDir = join(projectRoot, "dist");
function buildBootstrapPayload() {
  const curriculum = buildCurriculum();
  const levels = curriculum.levels;
  const demoPlacement = buildDemoPlacement(levels);
  const demoProgress = createProgressFromPlacement(levels, demoPlacement);

  return {
    app: {
      name: "Ruta English",
      preparedOn: "April 26, 2026",
      goal: "Mobile-first ESL app prototype for Spanish-speaking learners with quiz-based placement."
    },
    researchSummary,
    researchSources,
    intakeDataFields,
    policySummary,
    assessmentPolicy,
    teacherFeatures,
    placementBands,
    placementQuizQuestions,
    curriculum,
    demoStudent: {
      profile: buildDemoProfile(),
      placement: demoPlacement,
      progress: demoProgress
    }
  };
}

async function writeSupportFiles(targetDir) {
  const indexPath = join(publicDir, "index.html");
  const indexContent = await readFile(indexPath, "utf-8");

  await writeFile(join(targetDir, "bootstrap.json"), `${JSON.stringify(buildBootstrapPayload(), null, 2)}\n`, "utf-8");
  await writeFile(join(targetDir, "404.html"), indexContent, "utf-8");
  await writeFile(join(targetDir, ".nojekyll"), "", "utf-8");
}

async function writeRootDeployFiles() {
  const indexPath = join(publicDir, "index.html");
  const appPath = join(publicDir, "app.js");
  const stylesPath = join(publicDir, "styles.css");
  const faviconPath = join(publicDir, "favicon.svg");
  const bootstrapPayload = `${JSON.stringify(buildBootstrapPayload(), null, 2)}\n`;
  const indexContent = await readFile(indexPath, "utf-8");
  const appContent = await readFile(appPath, "utf-8");
  const stylesContent = await readFile(stylesPath, "utf-8");

  await writeFile(join(projectRoot, "index.html"), indexContent, "utf-8");
  await writeFile(join(projectRoot, "app.js"), appContent, "utf-8");
  await writeFile(join(projectRoot, "styles.css"), stylesContent, "utf-8");
  await writeFile(join(projectRoot, "bootstrap.json"), bootstrapPayload, "utf-8");
  await writeFile(join(projectRoot, "404.html"), indexContent, "utf-8");
  await writeFile(join(projectRoot, ".nojekyll"), "", "utf-8");
  await copyFile(faviconPath, join(projectRoot, "favicon.svg"));
}

async function build() {
  await rm(distDir, { recursive: true, force: true });
  await mkdir(distDir, { recursive: true });

  await copyFile(join(publicDir, "index.html"), join(distDir, "index.html"));
  await copyFile(join(publicDir, "app.js"), join(distDir, "app.js"));
  await copyFile(join(publicDir, "styles.css"), join(distDir, "styles.css"));
  await copyFile(join(publicDir, "favicon.svg"), join(distDir, "favicon.svg"));

  await writeSupportFiles(publicDir);
  await writeSupportFiles(distDir);
  await writeRootDeployFiles();

  console.log("Static GitHub Pages files are ready in public/, dist/, and the repo root.");
}

build().catch((error) => {
  console.error("Failed to build the static site.");
  console.error(error);
  process.exitCode = 1;
});
