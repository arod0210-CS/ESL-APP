import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

import { assessmentPolicy, buildCurriculum, buildDemoProfile, teacherFeatures } from "./data/curriculum.js";
import { placementBands, placementQuizQuestions } from "./data/placement-quiz.js";
import { intakeDataFields, policySummary, researchSources, researchSummary } from "./data/research.js";
import { buildDemoPlacement, calculatePlacement } from "./services/placement-service.js";
import { createProgressFromPlacement } from "./services/progression-service.js";

const currentFilePath = fileURLToPath(import.meta.url);
const srcDirectory = dirname(currentFilePath);
const projectRoot = normalize(join(srcDirectory, ".."));
const publicDir = join(projectRoot, "public");
const curriculum = buildCurriculum();
const levels = curriculum.levels;
const demoPlacement = buildDemoPlacement(levels);
const demoProgress = createProgressFromPlacement(levels, demoPlacement);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8"
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(payload));
}

function sendText(response, statusCode, message) {
  response.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8"
  });
  response.end(message);
}

async function parseJsonBody(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  const body = Buffer.concat(chunks).toString("utf-8");
  return body ? JSON.parse(body) : {};
}

async function serveStatic(pathname, response) {
  const resolvedPath =
    pathname === "/"
      ? join(publicDir, "index.html")
      : join(publicDir, pathname.replace(/^\/+/, ""));
  const normalizedPath = normalize(resolvedPath);

  try {
    if (!normalizedPath.startsWith(publicDir)) {
      sendText(response, 403, "Forbidden");
      return;
    }

    const file = await readFile(normalizedPath);
    const contentType = mimeTypes[extname(normalizedPath)] || "application/octet-stream";
    response.writeHead(200, {
      "Content-Type": contentType
    });
    response.end(file);
  } catch {
    sendText(response, 404, "Not found");
  }
}

function buildBootstrapPayload() {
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

export const server = createServer(async (request, response) => {
  const url = new URL(request.url || "/", "http://localhost:3000");

  if (request.method === "GET" && url.pathname === "/api/health") {
    sendJson(response, 200, { ok: true });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/bootstrap") {
    sendJson(response, 200, buildBootstrapPayload());
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/placement") {
    try {
      const body = await parseJsonBody(request);
      const placement = calculatePlacement(levels, body);
      const progress = createProgressFromPlacement(levels, placement);
      sendJson(response, 200, {
        profile: placement.profile,
        placement,
        progress
      });
    } catch (error) {
      sendJson(response, 400, {
        error: "Invalid placement payload",
        detail: error instanceof Error ? error.message : "Unknown error"
      });
    }

    return;
  }

  if (request.method === "GET") {
    await serveStatic(url.pathname, response);
    return;
  }

  sendText(response, 405, "Method not allowed");
});

export function startServer(port = Number(process.env.PORT || 3000)) {
  return new Promise((resolve) => {
    server.listen(port, () => {
      console.log(`Ruta English is running at http://localhost:${port}`);
      resolve(server);
    });
  });
}

if (normalize(process.argv[1] || "") === currentFilePath) {
  startServer();
}
