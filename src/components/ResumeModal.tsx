import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6" role="dialog" aria-modal="true" aria-label="Resume preview">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-xs no-print"
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="relative w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-2xl overflow-hidden"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 hairline-b no-print" style={{ backgroundColor: 'var(--bg-subtle)' }}>
              <div className="min-w-0">
                <div className="font-display font-bold text-sm truncate" style={{ color: 'var(--ink)' }}>
                  {PROFILE.name} — Resume
                </div>
                <div className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                  Print or save as PDF
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg text-xs font-semibold cursor-pointer hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline sm:inline">Print / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer hover:bg-[var(--surface-hover)]"
                  style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--ink)' }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="overflow-auto scroll-momentum p-3 sm:p-6 bg-[#E5E7EB]">
              <article
                id="printable-resume"
                className="bg-white text-[#111827] min-w-[600px] sm:min-w-0 max-w-[794px] mx-auto px-8 py-8 sm:px-10 sm:py-9 shadow-sm text-[11px] leading-[1.42]"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                <header className="text-center border-b border-[#111827] pb-2.5 mb-3">
                  <h1 className="text-2xl tracking-wider font-normal uppercase">Ayush Chaudhary</h1>
                  <p className="text-[10px] mt-1 text-[#374151]">
                    {PROFILE.email} &nbsp;|&nbsp; linkedin.com/in/ayushhchaudharyy &nbsp;|&nbsp; github.com/Godkunn &nbsp;|&nbsp; codolio.com/profile/GODKUN
                  </p>
                </header>

                <section className="mb-3">
                  <h2 className="text-[11.5px] font-bold border-b border-[#9CA3AF] uppercase tracking-wide mb-1">Summary</h2>
                  <p>
                    Pre-final year B.Tech student at NIT Agartala specializing in <strong>backend systems, application security, and guarded AI execution workflows</strong>. Experienced in building secure APIs and encrypted storage with <strong>Python, JavaScript (ES6+), FastAPI, PostgreSQL, Docker, JWT authentication, and AES-256 encryption</strong>, alongside open-source CI/CD and automated testing contributions (<strong>AI-on-Demand, Gradio, sktime</strong>).
                  </p>
                </section>

                <section className="mb-3">
                  <h2 className="text-[11.5px] font-bold border-b border-[#9CA3AF] uppercase tracking-wide mb-1">Education</h2>
                  <div className="flex justify-between font-bold">
                    <span>National Institute of Technology (NIT) Agartala</span>
                    <span>2024 – 2028 (Expected)</span>
                  </div>
                  <div className="flex justify-between italic text-[#374151]">
                    <span>B.Tech in Electrical Engineering</span>
                    <span>CGPA: 8.08 / 10</span>
                  </div>
                </section>

                <section className="mb-3">
                  <h2 className="text-[11.5px] font-bold border-b border-[#9CA3AF] uppercase tracking-wide mb-1">Skills</h2>
                  <ul className="space-y-0.5">
                    <li><strong>Languages:</strong> Python, JavaScript (ES6+), TypeScript, SQL, C++</li>
                    <li><strong>Security &amp; Auth:</strong> JWT Authentication, AES-256 Encryption, PBKDF2 Key Derivation, Schema Validation (Pydantic), SSRF Guards, AI Execution Guardrails, Access Isolation</li>
                    <li><strong>Backend &amp; Integration:</strong> FastAPI, Flask, REST APIs, WebSockets, AsyncIO, React.js, Capacitor</li>
                    <li><strong>Databases &amp; Infra:</strong> PostgreSQL, Redis, SQLite, MongoDB, Docker, GitHub Actions, Pytest, Cloudflare Tunnels, Git</li>
                    <li><strong>AI &amp; Core CS:</strong> LLM Tool-Calling, Structured Outputs, LangGraph, PyTorch / FLAN-T5, DSA, System Design, DBMS, Operating Systems</li>
                  </ul>
                </section>

                <section className="mb-3">
                  <h2 className="text-[11.5px] font-bold border-b border-[#9CA3AF] uppercase tracking-wide mb-1">Experience</h2>
                  <div className="flex justify-between font-bold">
                    <span>Open Source Contributor — AI-on-Demand (AIoD), Gradio, sktime</span>
                    <span>Nov 2025 – Apr 2026</span>
                  </div>
                  <ul className="list-disc pl-4 mt-1 space-y-0.5">
                    <li>Expanded the GitHub Actions CI pipeline to Windows for AI-on-Demand, resolving Pytest 8 and SQLite/PyMySQL failures across <strong>120+ automated tests (PR #690, merged)</strong>.</li>
                    <li>Shipped dark-mode Textbox UI fix to upstream <strong>gradio-app/gradio (PR #12605, merged)</strong>.</li>
                    <li>Fixed edge-case estimator regressions and pinned conflicting package dependencies in <strong>sktime</strong>, stabilizing cross-version test suites for time-series ML workflows.</li>
                  </ul>
                </section>

                <section className="mb-3">
                  <h2 className="text-[11.5px] font-bold border-b border-[#9CA3AF] uppercase tracking-wide mb-1">Projects</h2>
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between">
                        <span><strong>ARTHER-CONTROL: Autonomous Remote-Desktop AI Agent</strong> | Python, LLM Tool-Calling, WebSockets, Cloudflare Tunnels</span>
                        <span>Aug 2026</span>
                      </div>
                      <ul className="list-disc pl-4 mt-0.5 space-y-0.5">
                        <li>Mobile-to-desktop AI execution agent translating natural-language prompts into multi-step OS tasks with strict schema validation, action guardrails, and session-state checks.</li>
                        <li>Bidirectional WebSocket gateway over Cloudflare Tunnels with adaptive frame-rate throttling and compression.</li>
                      </ul>
                    </div>
                    <div>
                      <div className="flex justify-between">
                        <span><strong>GEO &amp; Brand AI-Readiness Auditor (Adobe Stage 3)</strong> | Python, agentskills.io, SSRF Guard</span>
                        <span>Sep 2026</span>
                      </div>
                      <ul className="list-disc pl-4 mt-0.5 space-y-0.5">
                        <li>4-pillar GEO scoring marketplace featuring SSRF guard, 98 hermetic tests, and a 512-domain empirical benchmark suite.</li>
                      </ul>
                    </div>
                    <div>
                      <div className="flex justify-between">
                        <span><strong>CampusFix: Real-Time Triage &amp; Matching Platform</strong> | FastAPI, PostgreSQL, React, Capacitor</span>
                        <span>Jan 2026</span>
                      </div>
                      <ul className="list-disc pl-4 mt-0.5 space-y-0.5">
                        <li>Sustained sub-100ms p95 API latency with JWT auth, connection pooling, audit logging, and composite PostgreSQL indexes cutting query latency by 40%.</li>
                      </ul>
                    </div>
                    <div>
                      <div className="flex justify-between">
                        <span><strong>Secure Vault: Encrypted Storage System</strong> | Python, Flask, SQLite, Cryptography</span>
                        <span>Jul 2025</span>
                      </div>
                      <ul className="list-disc pl-4 mt-0.5 space-y-0.5">
                        <li>Encrypted file storage using AES-256 (EAX mode), salted PBKDF2 key derivation, tamper detection, and normalized per-user SQLite access isolation with zero plaintext on disk.</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-[11.5px] font-bold border-b border-[#9CA3AF] uppercase tracking-wide mb-1">Achievements</h2>
                  <ul className="list-disc pl-4 space-y-0.5">
                    <li><strong>Adobe Hackathon 2026:</strong> Advanced to Stage 3 nationally as the sole qualifying team from NIT Agartala.</li>
                    <li><strong>Hackathon Winner:</strong> 2nd Runner-Up out of 50+ teams at GDG IIIT Agartala OpenVerse Hackathon (48-hour sprint).</li>
                    <li><strong>Competitive Programming:</strong> CodeChef 3-Star (Peak: 1660); 362 DSA problems solved across LeetCode (241) and CodeChef (121).</li>
                    <li><strong>Applied NLP &amp; Fine-Tuning:</strong> Kaggle Deep Past Challenge — FLAN-T5 Akkadian→English translation (33.4 score, Rank #1261).</li>
                  </ul>
                </section>
              </article>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
