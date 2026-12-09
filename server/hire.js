// "Hire a professional": public directory, professional sign-up, hire requests, admin review.
// Mounted from server.js:  require("./hire")(app, { h, limit, adminAuth, sendMail, CLIENT_URL });
const mongoose = require("mongoose");
const Professional = require("./models/Professional");
const HireRequest = require("./models/HireRequest");

// keep in sync with lib/hire.js on the frontend
const CATEGORIES = ["web", "mobile", "data", "uiux", "admin", "marketing", "finance", "support", "other"];
const MODES = ["remote", "onsite", "hybrid"];

const bad = (res, msg, code = 400) => res.status(code).json({ error: msg });
const validId = (id) => mongoose.isValidObjectId(id);
const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // so users can't inject regex
const url = (v) => (v ? (/^https?:\/\//i.test(v) ? v : `https://${v}`) : "");

// What the public sees. Email and phone are never included.
const card = (p) => ({
  id: String(p._id), name: p.name, headline: p.headline, category: p.category, skills: p.skills,
  bio: p.bio, location: p.location, yearsExperience: p.yearsExperience, workMode: p.workMode,
  linkedin: p.linkedin, available: p.available,
});

module.exports = function (app, { h, limit, adminAuth, sendMail }) {
  /* ---------- public: browse ---------- */
  // GET /api/professionals?q=&category=&workMode=&location=&page=&limit=
  app.get("/api/professionals", h(async (req, res) => {
    const { q, category, workMode, location } = req.query;
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const size = Math.min(24, Math.max(1, parseInt(req.query.limit, 10) || 12));
    const filter = { status: "approved" };
    if (CATEGORIES.includes(category)) filter.category = category;
    if (MODES.includes(workMode)) filter.workMode = workMode;
    if (location && String(location).trim()) filter.location = new RegExp(esc(String(location).trim()), "i");
    if (q && String(q).trim()) {
      const rx = new RegExp(esc(String(q).trim().slice(0, 60)), "i");
      filter.$or = [{ name: rx }, { headline: rx }, { skills: rx }, { bio: rx }];
    }
    const [items, total] = await Promise.all([
      Professional.find(filter).sort({ available: -1, createdAt: -1 }).skip((page - 1) * size).limit(size),
      Professional.countDocuments(filter),
    ]);
    res.json({ items: items.map(card), total, page, pages: Math.max(1, Math.ceil(total / size)) });
  }));

  app.get("/api/professionals/:id", h(async (req, res) => {
    const p = validId(req.params.id) && await Professional.findOne({ _id: req.params.id, status: "approved" });
    if (!p) return bad(res, "Professional not found.", 404);
    res.json(card(p));
  }));

  /* ---------- professional joins the directory (goes to admin review first) ---------- */
  app.post("/api/professionals/register", limit(10), h(async (req, res) => {
    const b = req.body || {};
    const t = (k) => String(b[k] || "").trim();
    for (const k of ["name", "email", "phone", "headline", "category", "location", "bio"])
      if (!t(k)) return bad(res, "Please fill in all required fields.");
    if (!/^\S+@\S+\.\S+$/.test(t("email"))) return bad(res, "Enter a valid email address.");
    if (!CATEGORIES.includes(t("category"))) return bad(res, "Choose a valid category.");
    if (t("bio").length < 40) return bad(res, "Tell us a little more about yourself (at least 40 characters).");
    const skills = (Array.isArray(b.skills) ? b.skills : String(b.skills || "").split(","))
      .map((s) => String(s).trim()).filter(Boolean).slice(0, 15);
    if (!skills.length) return bad(res, "Add at least one skill.");
    const years = Number(b.yearsExperience);
    if (!(years >= 0 && years <= 60)) return bad(res, "Enter your years of experience.");
    if (b.consent !== true) return bad(res, "Please confirm that your information is accurate.");

    const email = t("email").toLowerCase();
    if (await Professional.exists({ email })) return bad(res, "This email is already registered.", 409);
    try {
      await Professional.create({
        name: t("name"), email, phone: t("phone"), headline: t("headline").slice(0, 80), category: t("category"),
        skills, bio: t("bio").slice(0, 1200), location: t("location").slice(0, 80), yearsExperience: years,
        workMode: MODES.includes(b.workMode) ? b.workMode : "remote", linkedin: url(t("linkedin")),
      });
    } catch (e) {
      if (e.code === 11000) return bad(res, "This email is already registered.", 409);
      throw e;
    }
    res.status(201).json({ ok: true });
  }));

  /* ---------- client sends a hire request ---------- */
  app.post("/api/professionals/:id/hire", limit(10), h(async (req, res) => {
    const b = req.body || {};
    const t = (k) => String(b[k] || "").trim();
    if (!t("clientName") || !t("clientEmail") || !t("message")) return bad(res, "Name, email and message are required.");
    if (!/^\S+@\S+\.\S+$/.test(t("clientEmail"))) return bad(res, "Enter a valid email address.");
    if (t("message").length < 20) return bad(res, "Describe the job in a little more detail (at least 20 characters).");
    const p = validId(req.params.id) && await Professional.findOne({ _id: req.params.id, status: "approved" });
    if (!p) return bad(res, "Professional not found.", 404);
    if (!p.available) return bad(res, "This professional is not available right now.", 409);

    const r = await HireRequest.create({
      professional: p._id, clientName: t("clientName"), clientOrg: t("clientOrg").slice(0, 120),
      clientEmail: t("clientEmail").toLowerCase(), clientPhone: t("clientPhone").slice(0, 30), message: t("message").slice(0, 2000),
    });

    // Contact details are shared only here, by email, never on the public page.
    const text = `Hello ${p.name},\n\nSomeone would like to hire you through NexaDataEase.\n\nFrom: ${r.clientName}${r.clientOrg ? ` (${r.clientOrg})` : ""}\nEmail: ${r.clientEmail}\n${r.clientPhone ? `Phone: ${r.clientPhone}\n` : ""}\nMessage:\n${r.message}\n\nReply to them directly, or contact us if you need help.`;
    try { await sendMail(p.email, "New hire request via NexaDataEase", text); } catch (e) { console.error("Mail failed:", e.message); }
    if (process.env.ADMIN_EMAIL) {
      try { await sendMail(process.env.ADMIN_EMAIL, `Hire request for ${p.name}`, `${r.clientName} <${r.clientEmail}> wants to hire ${p.name}.\n\n${r.message}`); }
      catch (e) { console.error("Mail failed:", e.message); }
    }
    res.status(201).json({ ok: true });
  }));

  /* ---------- admin ---------- */
  app.get("/api/admin/professionals", adminAuth, h(async (req, res) => {
    const q = ["pending", "approved", "rejected"].includes(req.query.status) ? { status: req.query.status } : {};
    res.json(await Professional.find(q).sort({ createdAt: -1 }));
  }));

  app.post("/api/admin/professionals/:id/review", adminAuth, h(async (req, res) => {
    const { decision, note } = req.body || {};
    if (!["approved", "rejected"].includes(decision)) return bad(res, "Choose approve or reject.");
    if (decision === "rejected" && !String(note || "").trim()) return bad(res, "Add a short reason so the applicant knows what to fix.");
    const p = validId(req.params.id) && await Professional.findById(req.params.id);
    if (!p) return bad(res, "Professional not found.", 404);
    p.status = decision; p.reviewNote = String(note || "").trim().slice(0, 1000); p.reviewedAt = new Date();
    await p.save();
    const body = decision === "approved"
      ? `Hello ${p.name},\n\nYour profile is now live on the NexaDataEase "Hire a professional" page. Clients can send you hire requests, and we will forward them to this email.`
      : `Hello ${p.name},\n\nThank you for applying. We could not approve your profile yet.\n\nReason: ${p.reviewNote}\n\nYou are welcome to register again with the details fixed.`;
    try { await sendMail(p.email, `Your NexaDataEase profile: ${decision}`, body); } catch (e) { console.error("Mail failed:", e.message); }
    res.json({ status: p.status });
  }));

  app.post("/api/admin/professionals/:id/available", adminAuth, h(async (req, res) => {
    const p = validId(req.params.id) && await Professional.findByIdAndUpdate(req.params.id, { available: !!(req.body && req.body.available) }, { new: true });
    if (!p) return bad(res, "Professional not found.", 404);
    res.json({ available: p.available });
  }));

  app.get("/api/admin/hire-requests", adminAuth, h(async (req, res) => {
    res.json(await HireRequest.find().sort({ createdAt: -1 }).limit(200).populate("professional", "name headline"));
  }));
};