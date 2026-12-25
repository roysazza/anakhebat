import "dotenv/config";
import crypto from "crypto";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ADMIN_ACCESS_CODE = (process.env.ADMIN_ACCESS_CODE || "AZZA123").trim().toUpperCase();
const DATA_DIR = path.resolve(__dirname, "data");
const ACCESS_CODES_FILE = path.resolve(DATA_DIR, "access-codes.json");
const ADMIN_SESSIONS_FILE = path.resolve(DATA_DIR, "admin-sessions.json");
const PRODUCT_CLICKS_FILE = path.resolve(DATA_DIR, "product-clicks.json");

function readProductClicks(): Record<string, number> {
  ensureDataDir();
  if (!fs.existsSync(PRODUCT_CLICKS_FILE)) return {};
  try {
    const raw = fs.readFileSync(PRODUCT_CLICKS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: Record<string, number> = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof val === "number" && Number.isFinite(val) && val >= 0) {
        out[key] = Math.floor(val);
      }
    }
    return out;
  } catch {
    return {};
  }
}

function writeProductClicks(clicks: Record<string, number>) {
  ensureDataDir();
  fs.writeFileSync(PRODUCT_CLICKS_FILE, JSON.stringify(clicks, null, 2), "utf-8");
}

interface AccessCodeEntry {
  code: string;
  label: string;
  active: boolean;
  createdAt: string;
}

const CODE_REGEX = /^[A-Z0-9_-]{3,32}$/;

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readAccessCodes(): AccessCodeEntry[] {
  ensureDataDir();
  if (!fs.existsSync(ACCESS_CODES_FILE)) {
    const initial: AccessCodeEntry[] = [
      {
        code: "ANAKHEBAT",
        label: "Kode Standar Orang Tua (Bawaan)",
        active: true,
        createdAt: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(ACCESS_CODES_FILE, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
  try {
    const raw = fs.readFileSync(ACCESS_CODES_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is AccessCodeEntry =>
          item &&
          typeof item.code === "string" &&
          typeof item.active === "boolean"
      )
      .map((item) => ({
        code: item.code.trim().toUpperCase(),
        label: typeof item.label === "string" ? item.label.trim().slice(0, 100) : "",
        active: Boolean(item.active),
        createdAt: typeof item.createdAt === "string" ? item.createdAt : new Date().toISOString(),
      }));
  } catch {
    return [];
  }
}

function writeAccessCodes(codes: AccessCodeEntry[]) {
  ensureDataDir();
  fs.writeFileSync(ACCESS_CODES_FILE, JSON.stringify(codes, null, 2), "utf-8");
}

function readAdminSessions(): string[] {
  ensureDataDir();
  if (!fs.existsSync(ADMIN_SESSIONS_FILE)) return [];
  try {
    const raw = fs.readFileSync(ADMIN_SESSIONS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((t): t is string => typeof t === "string") : [];
  } catch {
    return [];
  }
}

function writeAdminSessions(tokens: string[]) {
  ensureDataDir();
  fs.writeFileSync(ADMIN_SESSIONS_FILE, JSON.stringify(tokens.slice(-25), null, 2), "utf-8");
}

function createAdminToken(): string {
  const token = crypto.randomBytes(24).toString("hex");
  const sessions = readAdminSessions();
  sessions.push(token);
  writeAdminSessions(sessions);
  return token;
}

function extractBearerToken(req: express.Request): string {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) return "";
  return header.slice(7).trim();
}

function safeCodeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function requireAdminToken(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) {
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ error: "Sesi pengelola diperlukan. Silakan verifikasi ulang akses admin." });
    return;
  }
  const sessions = readAdminSessions();
  const valid = sessions.some((s) => safeCodeEquals(s, token));
  if (!valid) {
    res.status(401).json({ error: "Sesi pengelola berakhir atau tidak valid. Silakan verifikasi ulang." });
    return;
  }
  next();
}

// Dedicated v1beta client for Nano Banana 3 SVG layering (lazily created when needed)
function getImageBetaAi() {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    apiVersion: "v1beta",
    httpOptions: {
      timeout: 300_000,
      headers: { "User-Agent": "aistudio-build" },
    },
  });
}

async function startServer() {
  // Ensure access codes store is initialized on startup
  readAccessCodes();

  const app = express();
  app.use(express.json({ limit: "2mb" }));

  // Access code verification (admin code or active admin-managed parent codes)
  app.post("/api/auth/verify-code", (req, res) => {
    const rawCode = typeof req.body?.code === "string" ? req.body.code.trim().toUpperCase() : "";
    if (!rawCode) {
      res.status(400).json({ valid: false, message: "Masukkan kode akses terlebih dahulu." });
      return;
    }

    if (safeCodeEquals(rawCode, ADMIN_ACCESS_CODE)) {
      const adminToken = createAdminToken();
      res.json({
        valid: true,
        role: "admin",
        accessMode: "AZZA123",
        label: "Mode Admin · MomDadPintar",
        adminToken,
      });
      return;
    }

    const codes = readAccessCodes();
    const matched = codes.find((entry) => entry.code === rawCode);
    if (matched) {
      if (!matched.active) {
        res.status(403).json({
          valid: false,
          message: "Kode akses ini sedang dinonaktifkan. Silakan hubungi Admin untuk informasi lebih lanjut.",
        });
        return;
      }
      res.json({
        valid: true,
        role: "parent",
        accessMode: "ANAKHEBAT",
        label: matched.label ? `Mode Orang Tua · ${matched.label}` : "Mode Orang Tua · Anak Hebat",
      });
      return;
    }

    res.status(401).json({
      valid: false,
      message: "Kode akses tidak sesuai. Silakan hubungi Admin untuk mendapatkan kode akses Anda.",
    });
  });

  // Unlock admin access-code management session (for already signed-in cloud admin)
  app.post("/api/admin/unlock", (req, res) => {
    const rawCode = typeof req.body?.code === "string" ? req.body.code.trim().toUpperCase() : "";
    if (!rawCode) {
      res.status(400).json({ error: "Masukkan kode verifikasi admin terlebih dahulu." });
      return;
    }
    if (!safeCodeEquals(rawCode, ADMIN_ACCESS_CODE)) {
      res.status(401).json({ error: "Kode verifikasi admin tidak sesuai." });
      return;
    }
    const adminToken = createAdminToken();
    res.json({ adminToken });
  });

  app.post("/api/admin/logout", (req, res) => {
    const token = extractBearerToken(req);
    if (token) {
      const sessions = readAdminSessions().filter((s) => !safeCodeEquals(s, token));
      writeAdminSessions(sessions);
    }
    res.json({ ok: true });
  });

  // Admin CRUD: Parent Access Codes
  app.get("/api/admin/access-codes", requireAdminToken, (_req, res) => {
    const codes = readAccessCodes();
    res.json({ codes });
  });

  app.post("/api/admin/access-codes", requireAdminToken, (req, res) => {
    const code = typeof req.body?.code === "string" ? req.body.code.trim().toUpperCase() : "";
    const label = typeof req.body?.label === "string" ? req.body.label.trim().slice(0, 100) : "";

    if (!CODE_REGEX.test(code)) {
      res.status(400).json({
        error: "Kode akses harus 3–32 karakter (huruf kapital, angka, tanda strip, atau garis bawah).",
      });
      return;
    }

    if (safeCodeEquals(code, ADMIN_ACCESS_CODE)) {
      res.status(400).json({ error: "Kode akses tersebut tidak dapat digunakan." });
      return;
    }

    const codes = readAccessCodes();
    if (codes.some((entry) => entry.code === code)) {
      res.status(409).json({ error: `Kode akses "${code}" sudah terdaftar.` });
      return;
    }

    const newEntry: AccessCodeEntry = {
      code,
      label,
      active: true,
      createdAt: new Date().toISOString(),
    };
    const next = [newEntry, ...codes];
    writeAccessCodes(next);
    res.status(201).json({ entry: newEntry, codes: next });
  });

  app.patch("/api/admin/access-codes/:code", requireAdminToken, (req, res) => {
    const targetCode = String(req.params.code || "").trim().toUpperCase();
    const codes = readAccessCodes();
    const idx = codes.findIndex((entry) => entry.code === targetCode);
    if (idx === -1) {
      res.status(404).json({ error: "Kode akses tidak ditemukan." });
      return;
    }

    const current = codes[idx];
    const updated: AccessCodeEntry = {
      ...current,
      active: typeof req.body?.active === "boolean" ? req.body.active : current.active,
      label:
        typeof req.body?.label === "string"
          ? req.body.label.trim().slice(0, 100)
          : current.label,
    };
    codes[idx] = updated;
    writeAccessCodes(codes);
    res.json({ entry: updated, codes });
  });

  app.delete("/api/admin/access-codes/:code", requireAdminToken, (req, res) => {
    const targetCode = String(req.params.code || "").trim().toUpperCase();
    const codes = readAccessCodes();
    const next = codes.filter((entry) => entry.code !== targetCode);
    if (next.length === codes.length) {
      res.status(404).json({ error: "Kode akses tidak ditemukan." });
      return;
    }
    writeAccessCodes(next);
    res.json({ codes: next });
  });

  // Real-time click tracking for digital products & app links
  app.get("/api/products/clicks", (_req, res) => {
    res.json({ clicks: readProductClicks() });
  });

  app.post("/api/products/:id/click", (req, res) => {
    const rawId = String(req.params.id || "").trim();
    if (!/^[a-zA-Z0-9_-]{1,128}$/.test(rawId)) {
      res.status(400).json({ error: "ID produk tidak valid." });
      return;
    }
    const clicks = readProductClicks();
    clicks[rawId] = (clicks[rawId] || 0) + 1;
    writeProductClicks(clicks);
    res.json({ id: rawId, count: clicks[rawId], clicks });
  });

  // Nano Banana 3 Layered SVG Generation for Editable Learning Cards & Posters
  app.post("/api/studio/generate-layered-svg", async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(400).json({
          error: "Kunci API Gemini belum dikonfigurasi pada server.",
        });
        return;
      }

      const title = typeof req.body?.title === "string" ? req.body.title.trim().slice(0, 120) : "";
      const prompt = typeof req.body?.prompt === "string" ? req.body.prompt.trim().slice(0, 800) : "";
      const aspectRatio =
        typeof req.body?.aspectRatio === "string" &&
        ["1:1", "4:3", "3:4", "16:9"].includes(req.body.aspectRatio)
          ? req.body.aspectRatio
          : "1:1";

      if (!prompt) {
        res.status(400).json({ error: "Deskripsi kartu atau poster tidak boleh kosong." });
        return;
      }

      const fullPrompt = [
        "Create a cheerful, clean, layered vector SVG educational poster/flashcard illustration for Indonesian early childhood learning (MomDadPintar Anak Hebat).",
        "Use a soft pastel sky blue and warm butter yellow color palette, clear distinct <g> layers (background, frame, main illustration, decorative stars/crescent, readable <text> title and subtitle).",
        title ? `Include clear title text: "${title}".` : "",
        `Theme & details: ${prompt}`,
      ]
        .filter(Boolean)
        .join(" ");

      const interaction = await getImageBetaAi().interactions.create({
        model: "gemini-nano-banana-3",
        input: fullPrompt,
        generation_config: {
          image_config: { task: "svg_layering" },
          thinking_level: "medium",
        },
        response_format: {
          type: "image",
          aspect_ratio: aspectRatio,
        },
        store: false,
      });

      let svgXml = "";
      let previewDataUrl = "";

      for (const step of interaction.steps ?? []) {
        if (step.type === "model_output") {
          for (const block of step.content ?? []) {
            if (block.type === "image" && block.data) {
              const mime = block.mime_type || "image/png";
              if (mime === "image/svg+xml" || mime.includes("svg")) {
                svgXml = Buffer.from(block.data, "base64").toString("utf-8");
              } else if (!previewDataUrl) {
                previewDataUrl = `data:${mime};base64,${block.data}`;
              }
            }
          }
        }
      }

      if (!svgXml && interaction.output_image?.data) {
        const mime = interaction.output_image.mime_type || "image/png";
        if (mime.includes("svg")) {
          svgXml = Buffer.from(interaction.output_image.data, "base64").toString("utf-8");
        } else if (!previewDataUrl) {
          previewDataUrl = `data:${mime};base64,${interaction.output_image.data}`;
        }
      }

      if (!svgXml) {
        res.status(502).json({
          error: "Model tidak mengembalikan lapisan SVG untuk permintaan ini. Silakan coba deskripsi yang lebih sederhana.",
          previewDataUrl: previewDataUrl || null,
        });
        return;
      }

      res.json({
        svg: svgXml,
        previewDataUrl: previewDataUrl || null,
      });
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      const status = typeof errObj?.status === "number" ? errObj.status : 500;
      const message = errObj?.message || "Gagal membuat poster berlapis.";
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.resolve(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MomDadPintar server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
