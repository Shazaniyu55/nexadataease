import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Layout from "../../components/Layout";
import { api, hasToken, ADMIN_KEY } from "../../lib/trainingApi";
import { input, label } from "../../components/training/ui";
import { proCat, modeName } from "../../lib/hire";

const STATUSES = ["pending", "approved", "rejected"];
const a = (p, m, b) => api(p, m, b, ADMIN_KEY);

export default function AdminProfessionals() {
  const [status, setStatus] = useState("pending");
  const [list, setList] = useState(null);
  const [sel, setSel] = useState(null);
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    try { setList(await a(`/admin/professionals?status=${status}`)); setErr(""); } catch (e) { setErr(e.message); }
  }, [status]);
  useEffect(() => { if (hasToken(ADMIN_KEY)) load(); }, [load]);

  async function review(decision) {
    try { await a(`/admin/professionals/${sel._id}/review`, "POST", { decision, note }); setSel(null); setNote(""); load(); }
    catch (e) { setErr(e.message); }
  }

  if (!hasToken(ADMIN_KEY)) return (
    <Layout title="Professionals — Admin"><p className="mx-auto max-w-6xl px-5 py-24 text-sm sm:px-8">Please <Link href="/training/admin" className="underline">log in as admin</Link> first.</p></Layout>
  );

  return (
    <Layout title="Professionals — Admin">
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <h1 className="border-b border-line pb-6 text-3xl font-semibold">Professional profiles</h1>
        <div className="mt-6 flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button key={s} onClick={() => { setStatus(s); setSel(null); }} className={`rounded-sm px-4 py-2 text-sm capitalize ${status === s ? "bg-navy text-white" : "bg-white text-ink/75"}`}>{s}</button>
          ))}
        </div>
        {err && <p className="mt-4 text-sm text-red-700" role="alert">{err}</p>}

        <div className="mt-6 grid gap-6 md:grid-cols-[320px_1fr]">
          <ul className="divide-y divide-line bg-white">
            {(list || []).map((p) => (
              <li key={p._id}>
                <button onClick={() => { setSel(p); setNote(""); }} className={`w-full px-4 py-3 text-left text-sm hover:bg-paper ${sel && sel._id === p._id ? "bg-paper" : ""}`}>
                  <span className="block font-medium">{p.name}</span>
                  <span className="text-ink/60">{p.headline} · {p.yearsExperience} yrs</span>
                </button>
              </li>
            ))}
            {list && !list.length && <li className="px-4 py-8 text-center text-sm text-ink/50">No {status} profiles.</li>}
          </ul>

          {sel && (
            <div className="space-y-4 bg-white p-6 text-sm">
              <div>
                <h2 className="text-xl font-semibold">{sel.name}</h2>
                <p className="text-ink/60">{sel.headline} · {proCat(sel.category)} · {modeName(sel.workMode)}</p>
              </div>
              <p>{sel.email} · {sel.phone} · {sel.location}</p>
              {sel.linkedin && <p><a href={sel.linkedin} target="_blank" rel="noreferrer" className="underline">{sel.linkedin}</a></p>}
              <p className="leading-relaxed text-ink/80">{sel.bio}</p>
              <p><span className="text-ink/50">Skills: </span>{sel.skills.join(", ")}</p>
              <div>
                <label className={label} htmlFor="note">Note (required when rejecting)</label>
                <textarea id="note" rows={3} className={input} value={note} onChange={(e) => setNote(e.target.value)} />
              </div>
              <div className="flex gap-3">
                <button onClick={() => review("approved")} className="rounded-sm bg-green px-5 py-2.5 font-medium text-white hover:bg-green-dark">Approve</button>
                <button onClick={() => review("rejected")} className="rounded-sm border border-line px-5 py-2.5">Reject</button>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}