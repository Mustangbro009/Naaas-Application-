import express from "express";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import path from "path";
import db from "./src/server/db";

// Mock Email Automation Service
const sendAutomatedEmail = (name: string, email: string) => {
  console.log(`\n[EMAIL AUTOMATION] Sending welcome email to ${name} (${email})`);
  console.log(`[EMAIL AUTOMATION] Subject: Welcome to NAAAS Holding Venture BD Ltd`);
  console.log(`[EMAIL AUTOMATION] Body: Dear ${name}, thank you for your interest. Our investment team will contact you shortly to discuss opportunities.\n`);
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // --- LEADS API ---
  app.get("/api/leads", (req, res) => {
    try {
      const leads = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all();
      res.json(leads);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to fetch leads" });
    }
  });

  app.post("/api/leads", (req, res) => {
    try {
      const { name, email, phone, interest, location } = req.body;
      const insert = db.prepare('INSERT INTO leads (name, email, phone, interest, location) VALUES (?, ?, ?, ?, ?)');
      const result = insert.run(name, email, phone || null, interest || null, location || 'Unknown');
      
      // Trigger Automated Email
      if (email) {
        sendAutomatedEmail(name, email);
      }

      res.json({ success: true, id: result.lastInsertRowid });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to create lead" });
    }
  });

  // --- PROPERTIES API ---
  app.get("/api/properties", (req, res) => {
    try {
      const properties = db.prepare('SELECT * FROM properties ORDER BY created_at DESC').all();
      res.json(properties);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to fetch properties" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
