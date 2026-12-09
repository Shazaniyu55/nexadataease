import { useEffect, useState } from "react";
import Link from "next/link";
import Layout from "../../components/Layout";
import Spinner from "../../components/Spinner";
import { Field, input, btn } from "../../components/training/ui";
import { api } from "../../lib/trainingApi";
import { PRO_CATS, proCat, MODES, modeName } from "../../lib/hire";

const EMPTY = { clientName: "", clientOrg: "", clientEmail: "", clientPhone: "", message: "" };

export default function Hire() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [mode, setMode] = useState("");
  const [loc, setLoc] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  const [target, setTarget] = useState(null); // professional being hired
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [formErr, setFormErr] = useState("");
  const [sent, setSent] = useState(false);

  // reload whenever a filter changes (typing is debounced so we don't call the API on every key)
  useEffect(() => {
    setData(null); setErr("");
    const t = setTimeout(() => {
      const p = new URLSearchParams({ page, ...(q && { q }), ...(cat && { category: cat }), ...(mode && { workMode: mode }), ...(loc && { location: loc }) });
      api(`/professionals?${p}`).then(setData).catch((e) => setErr(e.message));
    }, 300);
    return () => clearTimeout(t);
  }, [q, cat, mode, loc, page]);

  const filter = (setter) => (v) => { setter(v); setPage(1); };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function openHire(p) { setTarget(p); setForm(EMPTY); setFormErr(""); setSent(false); }

  async function send(e) {
    e.preventDefault(); setBusy(true); setFormErr("");
    try { await api(`/professionals/${target.id}/hire`, "POST", form); setSent(true); }
    catch (x) { setFormErr(x.message); }
    setBusy(false);
  }

  const loading = data === null && !err;

  return (
    <Layout title="Hire a Professional — NexaDataEase" description="Find vetted professionals and send a hire request in minutes.">
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-xs uppercase tracking-wide text-bronze-light">Hire a professional</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">Find skilled people ready to work.</h1>
          <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-white/70">
            Every professional here is reviewed by our team. Search by skill or role, then send a hire request, and we pass it straight to them.
          </p>
          <input
            value={q} onChange={(e) => filter(setQ)(e.target.value)} placeholder="Search by name, skill or role, e.g. Flutter, bookkeeping"
            className="mt-8 w-full max-w-2xl rounded-sm border-0 bg-white px-4 py-3 text-sm text-ink outline-none" aria-label="Search professionals"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8">
        <div className="flex flex-wrap gap-2">
          {[["", "All"], ...PRO_CATS].map(([v, t]) => (
            <button key={v} onClick={() => filter(setCat)(v)} className={`rounded-sm px-4 py-2 text-sm ${cat === v ? "bg-navy text-white" : "bg-white text-ink/75"}`}>{t}</button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:max-w-xl">
          <select value={mode} onChange={(e) => filter(setMode)(e.target.value)} className="border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-navy" aria-label="Work mode">
            <option value="">Any work mode</option>
            {MODES.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
          </select>
          <input value={loc} onChange={(e) => filter(setLoc)(e.target.value)} placeholder="Location, e.g. Abuja" className="border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-navy" />
        </div>

        {loading && (
          <div className="mt-16 flex items-center justify-center gap-3 text-ink/60" role="status">
            <Spinner className="h-6 w-6 text-navy" /><span className="text-sm">Loading professionals…</span>
          </div>
        )}
        {err && <p className="mt-6 text-sm text-red-700">{err}</p>}
        {data && <p className="mt-6 text-sm text-ink/60">{data.total} professional{data.total === 1 ? "" : "s"} found</p>}
        {data && !data.items.length && <p className="mt-6 text-ink/60">No one matches that search yet. Try fewer filters.</p>}

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {(data ? data.items : []).map((p) => (
            <article key={p.id} className="flex flex-col border-l-4 border-green bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-display text-lg text-white">{p.name.charAt(0).toUpperCase()}</div>
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-semibold">{p.name}</h3>
                  <p className="truncate text-sm text-ink/60">{p.headline}</p>
                </div>
              </div>
              <p className="mt-4 text-xs uppercase tracking-wide text-bronze">{proCat(p.category)} · {modeName(p.workMode)}</p>
              <p className="mt-1 text-sm text-ink/60">{p.location} · {p.yearsExperience} yr{p.yearsExperience === 1 ? "" : "s"} experience</p>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/70">{p.bio}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.skills.slice(0, 5).map((s) => <span key={s} className="bg-paper px-2 py-1 text-xs text-ink/70">{s}</span>)}
              </div>
              <div className="mt-auto flex items-center justify-between pt-5">
                <span className={`text-xs ${p.available ? "text-green-dark" : "text-ink/45"}`}>{p.available ? "● Available" : "Not available"}</span>
                <button onClick={() => openHire(p)} disabled={!p.available} className="rounded-sm bg-green px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-dark disabled:opacity-50">Hire</button>
              </div>
            </article>
          ))}
        </div>

        {data && data.pages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3 text-sm">
            <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="rounded-sm border border-line bg-white px-4 py-2 disabled:opacity-40">← Previous</button>
            <span className="text-ink/60">Page {data.page} of {data.pages}</span>
            <button disabled={page >= data.pages} onClick={() => setPage(page + 1)} className="rounded-sm border border-line bg-white px-4 py-2 disabled:opacity-40">Next →</button>
          </div>
        )}

        <div className="mt-16 border-y border-line bg-white p-6 text-center sm:p-10">
          <h2 className="text-2xl font-semibold">Are you a professional?</h2>
          <p className="mx-auto mt-2 max-w-prose text-sm text-ink/60">Create a profile and let organisations find and hire you.</p>
          <Link href="/hire/join" className={`${btn} mt-5 inline-block`}>Join the directory</Link>
        </div>
      </section>

      {target && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" onClick={() => setTarget(null)}>
          <div className="max-h-[90vh] w-full max-w-lg overflow-auto bg-white p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
            {sent ? (
              <div className="text-center">
                <h2 className="text-2xl font-semibold">Request sent</h2>
                <p className="mt-3 text-sm text-ink/70">We have passed your request to {target.name}. They will reply to {form.clientEmail}.</p>
                <button onClick={() => setTarget(null)} className={`${btn} mt-6`}>Done</button>
              </div>
            ) : (
              <form onSubmit={send} className="space-y-4">
                <div>
                  <h2 className="text-2xl font-semibold">Hire {target.name}</h2>
                  <p className="text-sm text-ink/60">{target.headline}</p>
                </div>
                <Field id="clientName" text="Your name *"><input id="clientName" className={input} value={form.clientName} onChange={set("clientName")} required /></Field>
                <Field id="clientOrg" text="Organisation"><input id="clientOrg" className={input} value={form.clientOrg} onChange={set("clientOrg")} /></Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="clientEmail" text="Email *"><input id="clientEmail" type="email" className={input} value={form.clientEmail} onChange={set("clientEmail")} required /></Field>
                  <Field id="clientPhone" text="Phone"><input id="clientPhone" className={input} value={form.clientPhone} onChange={set("clientPhone")} /></Field>
                </div>
                <Field id="message" text="What do you need done? *">
                  <textarea id="message" rows={5} className={input} value={form.message} onChange={set("message")} required placeholder="Describe the job, timeline and budget." />
                </Field>
                {formErr && <p className="text-sm text-red-700" role="alert">{formErr}</p>}
                <div className="flex gap-3">
                  <button type="submit" disabled={busy} className={btn}>{busy ? "Sending…" : "Send request"}</button>
                  <button type="button" onClick={() => setTarget(null)} className="rounded-sm border border-line px-6 py-3 text-sm">Cancel</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}