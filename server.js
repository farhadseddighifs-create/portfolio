const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const ORDERS_FILE = path.join(__dirname, "orders.json");
const MENU_FILE = path.join(__dirname, "menu.json");

app.use(express.json());

// Serve only these pages (never the whole folder: orders.json must stay private)
const PAGES = {
   "/": "architect.html",
   "/architect.html": "architect.html",
   "/index.html": "index-(18).html",
   "/1-project.html": "1-project.html",
   "/admin.html": "admin.html",
   "/menu-admin.html": "menu-admin.html",
   "/auth.js": "auth.js",
   "/format.js": "format.js",
   "/events.js": "events.js",
   "/1-style.css": "1-style.css",
   "/menu.html": "menu.html",
   "/architect.css": "architect.css",
   "/architect.js": "architect.js",
   "/architect-projects.js": "architect-projects.js",
   "/architect-fx.js": "architect-fx.js",
   "/architect-intro.js": "architect-intro.js",
};
for (const [url, file] of Object.entries(PAGES)) {
   app.get(url, (req, res) => res.sendFile(path.join(__dirname, file)));
}

// Public item photos only (orders.json stays private)
app.use("/images", express.static(path.join(__dirname, "images"), { index: false, dotfiles: "deny" }));

// Public project PDFs
app.use("/", (req, res, next) => {
   if (req.path.endsWith(".pdf")) {
      return res.sendFile(path.join(__dirname, req.path));
   }
   next();
});

// CORS (site runs on port 8000)
app.use((req, res, next) => {
   res.header("Access-Control-Allow-Origin", "*");
   res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
   res.header("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
   if (req.method === "OPTIONS") return res.sendStatus(204);
   next();
});

// ---------- Admin authentication ----------
const crypto = require("crypto");

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
if (!ADMIN_PASSWORD) {
   console.error("ERROR: ADMIN_PASSWORD is not set. Set it and restart the server.");
   process.exit(1);
}

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const tokens = new Map();                  // token -> expiry time
const failures = new Map();                // ip -> { count, until }

function sha(text) {
   return crypto.createHash("sha256").update(String(text)).digest();
}

function passwordMatches(input) {
   return crypto.timingSafeEqual(sha(input), sha(ADMIN_PASSWORD));
}

app.post("/login", (req, res) => {
   const ip = req.ip;
   const f = failures.get(ip) || { count: 0, until: 0 };
   if (f.until > Date.now()) {
      return res.status(429).json({ error: "Too many attempts. Try again in a minute." });
   }
   if (!passwordMatches((req.body || {}).password || "")) {
      f.count += 1;
      if (f.count >= 5) {
         f.count = 0;
         f.until = Date.now() + 60 * 1000;
      }
      failures.set(ip, f);
      return res.status(401).json({ error: "Wrong password." });
   }
   failures.delete(ip);
   const token = crypto.randomBytes(32).toString("hex");
   tokens.set(token, Date.now() + TOKEN_TTL_MS);
   res.json({ token });
});

// Everything is protected except the public routes below
app.use((req, res, next) => {
   if (req.method === "OPTIONS") return next();
   const isPublic =
      (req.method === "GET" && req.path === "/menu") ||
      (req.method === "POST" && req.path === "/orders") ||
      (req.method === "POST" && req.path === "/login");
   if (isPublic) return next();

   const header = req.headers.authorization || "";
   const token = header.startsWith("Bearer ") ? header.slice(7) : "";
   const expiry = tokens.get(token);
   if (!expiry || expiry < Date.now()) {
      tokens.delete(token);
      return res.status(401).json({ error: "Login required." });
   }
   next();
});

app.post("/logout", (req, res) => {
   const header = req.headers.authorization || "";
   tokens.delete(header.slice(7));
   res.json({ ok: true });
});
// Lets admin pages force a login before showing anything
app.get("/auth-check", (req, res) => res.json({ ok: true }));
// ---------- End admin authentication ----------

function readJson(file) {
   try {
      return JSON.parse(fs.readFileSync(file, "utf8"));
   } catch (err) {
      if (err.code === "ENOENT") return [];
      throw new Error("Data file is unreadable or corrupt: " + file);
   }
}

const readOrders = () => readJson(ORDERS_FILE);
const saveOrders = (orders) =>
   fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));
const readMenu = () => readJson(MENU_FILE);

app.get("/menu", (req, res) => res.json(readMenu()));

app.get("/orders", (req, res) => res.json(readOrders()));

app.post("/orders", (req, res) => {
   const { lines } = req.body;
   if (!Array.isArray(lines) || lines.length === 0) {
      return res.status(400).json({ error: "Order must have at least one item." });
   }

   const menu = readMenu();
   const savedLines = [];
   let total = 0;

   for (const line of lines) {
      const item = menu.find((m) => String(m.id) === String(line.id));
      const qty = line.qty;
      if (!item) return res.status(400).json({ error: "Unknown item: " + line.id });
      if (!Number.isInteger(qty) || qty < 1) {
         return res.status(400).json({ error: "Invalid quantity for item " + line.id });
      }
      savedLines.push({ id: item.id, name: item.name, price: item.price, qty });
      total += item.price * qty;
   }

   const orders = readOrders();
   const now = new Date();
   const day = now.toLocaleDateString("en-CA");
   const number = Math.max(0, ...orders.filter((o) => o.day === day).map((o) => o.number || 0)) + 1;

   const order = {
      id: String(Date.now()),
      number,
      day,
      date: now.toLocaleString(),
      status: "pending",
      lines: savedLines,
      total: Math.round(total * 100) / 100,
   };

   orders.push(order);
   saveOrders(orders);
   res.status(201).json(order);
});

// Change status (pending -> done)
app.patch("/orders/:id", (req, res) => {
   const { status } = req.body;
   if (!["pending", "done"].includes(status)) {
      return res.status(400).json({ error: "Invalid status." });
   }
   const orders = readOrders();
   const order = orders.find((o) => o.id === req.params.id);
   if (!order) return res.status(404).json({ error: "Order not found." });
   order.status = status;
   saveOrders(orders);
   res.json(order);
});

// Delete an order
app.delete("/orders/:id", (req, res) => {
   const orders = readOrders();
   const index = orders.findIndex((o) => o.id === req.params.id);
   if (index === -1) return res.status(404).json({ error: "Order not found." });
   orders.splice(index, 1);
   saveOrders(orders);
   res.json({ ok: true });
});

// Sales report: per-day totals and product totals
app.get("/reports/sales", (req, res) => {
   const orders = readOrders();
   const days = {};
   const products = {};

   for (const order of orders) {
      const day = order.day || "unknown";
      if (!days[day]) days[day] = { day, orders: 0, total: 0 };
      days[day].orders += 1;
      days[day].total += order.total;

      for (const line of order.lines) {
         const key = String(line.name).trim().toLowerCase();
         if (!products[key]) {
            products[key] = { name: String(line.name).trim(), qty: 0, revenue: 0 };
         }
         products[key].qty += line.qty;
         products[key].revenue += line.price * line.qty;
      }

   }

   const round = (n) => Math.round(n * 100) / 100;
   res.json({
      days: Object.values(days)
         .map((d) => ({ ...d, total: round(d.total) }))
         .sort((a, b) => b.day.localeCompare(a.day)),
      products: Object.values(products)
         .map((p) => ({ ...p, revenue: round(p.revenue) }))
         .sort((a, b) => b.qty - a.qty),
   });
});

// ---------- Menu management ----------
const fsMenu = require("fs");

function loadMenuFile() {
   try {
      return JSON.parse(fsMenu.readFileSync(MENU_FILE, "utf8"));
   } catch (e) {
      return [];
   }
}

function saveMenuFile(items) {
   fsMenu.writeFileSync(MENU_FILE, JSON.stringify(items, null, 2));
}

// Validate and clean product fields; returns { error } or { value }
// Image paths are limited to local /images/... paths or absolute http(s) URLs.
// Anything else is dropped, so the value can never inject a javascript: URL.
function cleanImagePath(value) {
   const raw = String(value || "").trim();
   if (!raw) return "";
   if (raw.startsWith("/")) return raw;
   if (/^https?:\/\//i.test(raw)) return raw;
   return "";
}

function cleanProduct(body, partial) {
   const out = {};
   if (!partial || body.name !== undefined) {
      const name = String(body.name || "").trim();
      if (!name) return { error: "Name is required." };
      out.name = name;
   }
   if (!partial || body.category !== undefined) {
      const category = String(body.category || "").trim().toLowerCase();
      if (!category) return { error: "Category is required." };
      out.category = category;
   }
   if (!partial || body.price !== undefined) {
      const price = Number(body.price);
      if (!Number.isFinite(price) || price <= 0) {
         return { error: "Price must be a number greater than 0." };
      }
      out.price = Math.round(price * 100) / 100;
   }
   if (!partial || body.description !== undefined) {
      out.description = String(body.description || "").trim();
   }
   if (!partial || body.details !== undefined) {
      out.details = String(body.details || "").trim();
   }
   if (!partial || body.image !== undefined) {
      out.image = cleanImagePath(body.image);
   }
   return { value: out };
}

app.post("/menu", (req, res) => {
   const r = cleanProduct(req.body || {}, false);
   if (r.error) return res.status(400).json({ error: r.error });
   const items = loadMenuFile();
   const id = items.reduce((m, p) => Math.max(m, Number(p.id)), 0) + 1;
   const item = { id, ...r.value };
   items.push(item);
   saveMenuFile(items);
   res.status(201).json(item);
});

app.patch("/menu/:id", (req, res) => {
   const items = loadMenuFile();
   const item = items.find((p) => String(p.id) === req.params.id);
   if (!item) return res.status(404).json({ error: "Product not found." });
   const r = cleanProduct(req.body || {}, true);
   if (r.error) return res.status(400).json({ error: r.error });
   Object.assign(item, r.value);
   saveMenuFile(items);
   res.json(item);
});

app.delete("/menu/:id", (req, res) => {
   const items = loadMenuFile();
   const next = items.filter((p) => String(p.id) !== req.params.id);
   if (next.length === items.length) {
      return res.status(404).json({ error: "Product not found." });
   }
   saveMenuFile(next);
   res.json({ ok: true });
});
// Upload a product photo into images/ (admin only, the auth check above applies)
const IMAGE_TYPES = { "image/webp": ".webp", "image/png": ".png", "image/jpeg": ".jpg" };
app.post(
   "/upload-image",
   express.raw({ type: Object.keys(IMAGE_TYPES), limit: "5mb" }),
   (req, res) => {
      const ext = IMAGE_TYPES[req.headers["content-type"]];
      if (!ext || !req.body || !req.body.length) {
         return res.status(400).json({ error: "Please choose a WebP, PNG or JPG image (max 5 MB)." });
      }
      const base = String(req.query.name || "product")
         .toLowerCase()
         .replace(/\.[a-z0-9]+$/, "")
         .replace(/[^a-z0-9]+/g, "-")
         .replace(/^-+|-+$/g, "") || "product";
      const file = base + "-" + Date.now() + ext;
      fsMenu.writeFileSync(path.join(__dirname, "images", file), req.body);
      res.status(201).json({ image: "/images/" + file });
   }
);

// ---------- End menu management ----------

app.listen(PORT, () => console.log("Server running on http://localhost:" + PORT));
