import { useState } from "react";
import Link from "next/link";
import Layout from "../../components/Layout";
import { Field, input, btn } from "../../components/training/ui";
import { api } from "../../lib/trainingApi";
import { PRO_CATS, MODES } from "../../lib/hire";

const START = { name: "", email: "", phone: "", headline: "", category: "web", skills: "", yearsExperience: "", location: "", workMode: "remote", linkedin: "", bio: "", consent: false };

export default function Join() {
  const [f, setF] = useState(START);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr("");
    try {
      await api("/professionals/register", "POST", { ...f, skills: f.skills.split(",").map((s) => s.trim()).filter(Boolean), yearsExperience: Number(f.yearsExperience) });
      setDone(true);
    } catch (x) { setErr(x.message); }
    setBusy(false);
  }

  return (
    <Layout title="Join as a Professional — NexaDataEase" description="Create a profile and get hired by organisations.">
      <section className="mx-auto max-w-2xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
        <p className="text-xs uppercase tracking-wide text-ink/45">Join the directory</p>
        <h1 className="mt-3 text-4xl font-semibold">Get found by people who need your skills.</h1>

        {done ? (
          <div className="mt-8 border-l-4 border-green bg-white p-6">
            <h2 className="text-xl font-semibold">Profile submitted</h2>
            <p className="mt-2 text-sm text-ink/70">Our team will review it and email you. Once approved, you will appear on the hire page.</p>
            <Link href="/hire" className={`${btn} mt-5 inline-block`}>Back to directory</Link>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" text="Full name *"><input id="name" className={input} value={f.name} onChange={set("name")} required /></Field>
              <Field id="headline" text="Role / headline *"><input id="headline" className={input} value={f.headline} onChange={set("headline")} placeholder="e.g. Flutter developer" required /></Field>
              <Field id="email" text="Email *"><input id="email" type="email" className={input} value={f.email} onChange={set("email")} required /></Field>
              <Field id="phone" text="Phone *"><input id="phone" className={input} value={f.phone} onChange={set("phone")} required /></Field>
              <Field id="category" text="Category *">
                <select id="category" className={input} value={f.category} onChange={set("category")}>{PRO_CATS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
              </Field>
              <Field id="workMode" text="Work mode">
                <select id="workMode" className={input} value={f.workMode} onChange={set("workMode")}>{MODES.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
              </Field>
              <Field id="location" text="Location *"><input id="location" className={input} value={f.location} onChange={set("location")} placeholder="e.g. Abuja, Nigeria" required /></Field>
              <Field id="yearsExperience" text="Years of experience *"><input id="yearsExperience" type="number" min="0" max="60" className={input} value={f.yearsExperience} onChange={set("yearsExperience")} required /></Field>
            </div>
            <Field id="skills" text="Skills * (separate with commas)"><input id="skills" className={input} value={f.skills} onChange={set("skills")} placeholder="Flutter, Firebase, REST APIs" required /></Field>
            <Field id="linkedin" text="LinkedIn or portfolio link"><input id="linkedin" className={input} value={f.linkedin} onChange={set("linkedin")} /></Field>
            <Field id="bio" text="About you *"><textarea id="bio" rows={5} className={input} value={f.bio} onChange={set("bio")} required placeholder="What you do, what you have built, what you are looking for." /></Field>
            <label className="flex items-start gap-2 text-sm text-ink/70">
              <input type="checkbox" checked={f.consent} onChange={set("consent")} className="mt-1" />
              I confirm this information is accurate and I agree to be contacted about work.
            </label>
            {err && <p className="text-sm text-red-700" role="alert">{err}</p>}
            <button type="submit" disabled={busy} className={btn}>{busy ? "Submitting…" : "Submit profile"}</button>
          </form>
        )}
      </section>
    </Layout>
  );
}