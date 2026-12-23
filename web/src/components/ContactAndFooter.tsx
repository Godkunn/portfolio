import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { CodeChefIcon, CodolioIcon, GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';
import { IconFrame } from './PremiumIcons';

interface ContactAndFooterProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onOpenResume: () => void;
}

export function ContactAndFooter({
  copiedEmail,
  onCopyEmail,
  onOpenResume,
}: ContactAndFooterProps) {
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [message, setMessage] = useState('');
  const [copiedMsg, setCopiedMsg] = useState(false);

  const composedBody = `Hi Ayush,\n\n${message || 'I reviewed your portfolio and would like to connect regarding an engineering opportunity.'}\n\nBest,\n${senderName || 'Hiring Team'}${senderOrg ? ` (${senderOrg})` : ''}`;

  const handleMailto = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Opportunity / Hello from ${senderName || 'Portfolio Visitor'}`);
    const body = encodeURIComponent(composedBody);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${PROFILE.email}\n\n${composedBody}`);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      // clipboard blocked
    }
  };

  return (
    <footer
      id="contact"
      className="pt-14 sm:pt-22 hairline-t"
      style={{ paddingBottom: 'calc(2.5rem + env(safe-area-inset-bottom))' }}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-6 space-y-5 min-w-0">
            <div className="space-y-3">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
                Contact
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight" style={{ color: 'var(--ink)' }}>
                Get in touch
              </h2>
              <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: 'var(--ink-secondary)' }}>
                Open to internships and entry-level opportunities across software engineering, full-stack/backend, AI/ML, security, and DevOps automation.
              </p>
            </div>

            <div className="space-y-2.5 max-w-md">
              <button
                type="button"
                onClick={onCopyEmail}
                className="w-full px-3.5 py-3 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-colors hover:bg-[var(--surface-hover)] min-h-[54px]"
                style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border-strong)' }}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <IconFrame tone="amber" size="sm">
                    <Mail className="w-4 h-4" />
                  </IconFrame>
                  <span className="font-mono-tech text-xs sm:text-sm truncate" style={{ color: 'var(--ink)' }}>
                    {PROFILE.email}
                  </span>
                </span>
                <span
                  className="font-mono-tech text-[10px] inline-flex items-center gap-1 shrink-0"
                  style={{ color: copiedEmail ? 'var(--emerald)' : 'var(--ink-muted)' }}
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedEmail ? 'Copied' : 'Copy'}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { label: 'GitHub', href: PROFILE.links.github, Icon: GitHubIcon },
                { label: 'LinkedIn', href: PROFILE.links.linkedin, Icon: LinkedInIcon },
                { label: 'Codolio', href: PROFILE.links.codolio, Icon: CodolioIcon },
                { label: 'LeetCode', href: PROFILE.links.leetcode, Icon: LeetCodeIcon },
                { label: 'CodeChef', href: PROFILE.links.codechef, Icon: CodeChefIcon },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg text-xs font-medium transition-colors hover:border-[var(--accent-border)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Direct Message Composer */}
          <form onSubmit={handleMailto} className="lg:col-span-6 surface-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="font-display font-bold text-base" style={{ color: 'var(--ink)' }}>
              Send a Message
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Your Name
                </span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3 min-h-[42px] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)', color: 'var(--ink)' }}
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Company / Team
                </span>
                <input
                  type="text"
                  value={senderOrg}
                  onChange={(e) => setSenderOrg(e.target.value)}
                  placeholder="Team or company"
                  className="w-full px-3 min-h-[42px] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)', color: 'var(--ink)' }}
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                Message
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about the role, project, or collaboration..."
                className="w-full px-3 py-2.5 rounded-xl text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)', color: 'var(--ink)' }}
              />
            </label>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl text-sm font-semibold cursor-pointer hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <Send className="w-4 h-4" />
                <span>Send Email</span>
              </button>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl text-sm font-medium cursor-pointer hover:bg-[var(--surface-hover)]"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-strong)', color: 'var(--ink)' }}
              >
                {copiedMsg ? <Check className="w-4 h-4" style={{ color: 'var(--emerald)' }} /> : <Copy className="w-4 h-4" />}
                <span>{copiedMsg ? 'Copied Draft' : 'Copy Draft'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Clean Minimal Footer Bar */}
        <div className="mt-14 pt-6 hairline-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <div>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <a href="#projects" className="hover:text-[var(--ink)] transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-[var(--ink)] transition-colors">
              Experience
            </a>
            <button type="button" onClick={onOpenResume} className="hover:text-[var(--ink)] cursor-pointer transition-colors">
              Resume
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
