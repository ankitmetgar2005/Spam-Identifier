import "dotenv/config";
import express from "express";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createServer as createViteServer } from "vite";
import { createApp } from "./src/server/app.ts";
import { attachLiveCoachWebSocket } from "./src/server/liveCoach.ts";

const PORT = 3000;

async function startServer(): Promise<void> {
  const app = createApp();
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexHtml = path.join(distDir, "index.html");
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send("Application build not found.");
      }
    });
  }

  const httpServer = http.createServer(app);
  attachLiveCoachWebSocket({
    onUpgradeRegister: (handler) => {
      httpServer.on("upgrade", handler);
    },
  });

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Spam Identifier server listening on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error(
    "Failed to start Spam Identifier server:",
    error instanceof Error ? error.message : "Unknown error",
  );
  process.exit(1);
});
