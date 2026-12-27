import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Check,
  Copy,
  ExternalLink,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  portfolioData,
  type CertificationItem,
  type CredentialCategory,
  type CredentialType,
} from '../data/portfolio';
import { RevealOnScroll, TiltCard, useToast } from './motion';

const categoryOptions: Array<'All' | CredentialCategory> = [
  'All',
  'Cloud & DevOps',
  'Programming',
  'Data & AI',
  'Cybersecurity & Networking',
  'Software Testing & QA',
  'Professional Development',
];

const issuerOptions: Array<'All' | CertificationItem['filterGroup']> = [
  'All',
  'Google',
  'IBM',
  'Cisco',
  'University of Michigan',
  'Udemy',
];

const typeStyles: Record<CredentialType, string> = {
  Specialization:
    'border-[#24D6B1]/35 bg-[#24D6B1]/12 text-[#0d9478] dark:text-[#24D6B1]',
  'Training Program':
    'border-[#765BFF]/35 bg-[#765BFF]/12 text-[#765BFF] dark:text-[#a896ff]',
  'Course Completion':
    'border-slate-200 bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-[#A3ADC2]',
  'Practical Lab':
    'border-amber-400/35 bg-amber-500/10 text-amber-700 dark:text-amber-300',
};

const IssuerEmblem: React.FC<{ group: CertificationItem['filterGroup'] }> = ({
  group,
}) => {
  const styles: Record<CertificationItem['filterGroup'], { bg: string; text: string }> = {
    Google: { bg: 'bg-sky-500/15 text-sky-600 dark:text-sky-300', text: 'G' },
    IBM: { bg: 'bg-blue-600/15 text-blue-700 dark:text-blue-300', text: 'IBM' },
    Cisco: { bg: 'bg-teal-500/15 text-teal-700 dark:text-teal-300', text: 'CS' },
    'University of Michigan': {
      bg: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
      text: 'UM',
    },
    Udemy: { bg: 'bg-purple-500/15 text-purple-700 dark:text-purple-300', text: 'U' },
  };
  const s = styles[group];
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-1.5 font-mono text-[10px] font-bold ${s.bg}`}
    >
      {s.text}
    </span>
  );
};

export const CredentialsSection: React.FC = () => {
  const { pushToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | CredentialCategory>('All');
  const [issuerFilter, setIssuerFilter] = useState<'All' | CertificationItem['filterGroup']>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'category' | 'issuer'>('newest');
  const [selectedCredential, setSelectedCredential] = useState<CertificationItem | null>(
    null
  );
  const [copiedId, setCopiedId] = useState(false);

  const featured = useMemo(
    () => portfolioData.certifications.filter((c) => c.featured),
    []
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = portfolioData.certifications.filter((cert) => {
      if (categoryFilter !== 'All' && cert.category !== categoryFilter) return false;
      if (issuerFilter !== 'All' && cert.filterGroup !== issuerFilter) return false;
      if (!q) return true;
      return (
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.category.toLowerCase().includes(q) ||
        cert.credentialType.toLowerCase().includes(q) ||
        (cert.credentialId ?? '').toLowerCase().includes(q) ||
        cert.skills.some((sk) => sk.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') {
        return b.sortDate.localeCompare(a.sortDate);
      }
      if (sortBy === 'category') {
        return a.category.localeCompare(b.category) || a.title.localeCompare(b.title);
      }
      return a.issuer.localeCompare(b.issuer) || b.sortDate.localeCompare(a.sortDate);
    });
  }, [searchQuery, categoryFilter, issuerFilter, sortBy]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCredential(null);
    };
    if (selectedCredential) {
      window.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedCredential]);

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      pushToast({
        variant: 'success',
        title: 'Credential ID copied',
        description: id,
      });
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      pushToast({
        variant: 'error',
        title: 'Copy failed',
        description: 'Select and copy the Credential ID manually.',
      });
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setIssuerFilter('All');
    setSortBy('newest');
  };

  return (
    <section id="credentials" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll className="mb-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#765BFF] uppercase dark:text-[#24D6B1]">
            <Award className="h-4 w-4" />
            <span>Verified Credentials &amp; Continuous Learning</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F5F7FF]">
            {portfolioData.certifications.length} recorded credentials across cloud, systems, data &amp; QA.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#A3ADC2]">
            Each entry clearly distinguishes between specializations, training programs, course completion certificates, and practical labs. Verification links are shown only when publicly recorded.
          </p>
        </RevealOnScroll>

        {/* Featured Credentials Strip */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-[#A3ADC2]">
            <Sparkles className="h-3.5 w-3.5 text-[#765BFF] dark:text-[#24D6B1]" />
            Featured Credentials
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((cert) => (
              <TiltCard
                key={`feat-${cert.title}`}
                tilt={false}
                onClick={() => setSelectedCredential(cert)}
                className="flex h-full cursor-pointer flex-col justify-between p-4 sm:p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <IssuerEmblem group={cert.filterGroup} />
                      <span className="font-mono text-[11px] font-semibold text-slate-700 dark:text-[#F5F7FF]">
                        {cert.issuer}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${typeStyles[cert.credentialType]}`}
                    >
                      {cert.credentialType}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-sm leading-snug font-semibold text-slate-950 dark:text-[#F5F7FF]">
                    {cert.title}
                  </h3>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-2.5 font-mono text-[10px] text-slate-500 dark:border-white/10 dark:text-[#A3ADC2]">
                  <span>{cert.issued || cert.category}</span>
                  <span className="text-[#765BFF] dark:text-[#24D6B1]">View details →</span>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* Search, Issuer & Sort Controls */}
        <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4 backdrop-blur-md md:flex-row md:items-center dark:border-white/10 dark:bg-[#0F1728]/80">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, issuer, skill, or Credential ID..."
              aria-label="Search credentials"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-xs text-slate-900 outline-none transition focus:border-[#765BFF] focus:ring-2 focus:ring-[#765BFF]/20 dark:border-white/10 dark:bg-[#090D18] dark:text-[#F5F7FF]"
            />
          </div>

          <div className="flex flex-wrap gap-2.5">
            <select
              value={issuerFilter}
              onChange={(e) =>
                setIssuerFilter(e.target.value as 'All' | CertificationItem['filterGroup'])
              }
              aria-label="Filter by issuer"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 outline-none focus:border-[#765BFF] dark:border-white/10 dark:bg-[#090D18] dark:text-[#F5F7FF]"
            >
              {issuerOptions.map((issuer) => (
                <option key={issuer} value={issuer}>
                  {issuer === 'All' ? 'All Issuers' : issuer}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'newest' | 'category' | 'issuer')
              }
              aria-label="Sort credentials"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 outline-none focus:border-[#765BFF] dark:border-white/10 dark:bg-[#090D18] dark:text-[#F5F7FF]"
            >
              <option value="newest">Sort: Newest</option>
              <option value="category">Sort: Category</option>
              <option value="issuer">Sort: Issuer</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-6 flex flex-wrap gap-1.5">
          {categoryOptions.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`relative rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border-[#765BFF] bg-[#765BFF] text-white dark:border-[#24D6B1] dark:bg-[#24D6B1] dark:text-[#090D18]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#765BFF]/40 hover:text-slate-950 dark:border-white/10 dark:bg-[#151D30] dark:text-[#A3ADC2] dark:hover:text-[#F5F7FF]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Count Bar */}
        <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-[#A3ADC2]">
          <span>
            Showing {filtered.length} of {portfolioData.certifications.length} credentials
          </span>
          {(searchQuery || categoryFilter !== 'All' || issuerFilter !== 'All') && (
            <button
              onClick={resetFilters}
              className="text-[#765BFF] underline underline-offset-2 dark:text-[#24D6B1]"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Credential Grid or Empty State */}
        {filtered.length === 0 ? (
          <div
            role="status"
            className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-10 text-center dark:border-white/15 dark:bg-[#0F1728]/50"
          >
            <p className="text-sm font-medium text-slate-700 dark:text-[#F5F7FF]">
              No credentials match your current search or filter selection.
            </p>
            <button
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-[#765BFF] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#6446ff]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cert) => (
              <TiltCard
                key={`${cert.filterGroup}-${cert.title}`}
                tilt={false}
                onClick={() => setSelectedCredential(cert)}
                className="flex h-full cursor-pointer flex-col justify-between p-5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <IssuerEmblem group={cert.filterGroup} />
                      <div className="min-w-0">
                        <div className="truncate font-mono text-[11px] font-semibold text-slate-800 dark:text-[#F5F7FF]">
                          {cert.issuer}
                        </div>
                        <div className="font-mono text-[10px] text-slate-500 dark:text-[#A3ADC2]">
                          {cert.issued || 'Date not listed'}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[9px] font-medium ${typeStyles[cert.credentialType]}`}
                    >
                      {cert.credentialType}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-sm leading-snug font-semibold text-slate-950 dark:text-[#F5F7FF]">
                    {cert.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-white/[0.04] dark:text-[#A3ADC2]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5 font-mono text-[10px] dark:border-white/10">
                  <span
                    title={cert.credentialId}
                    className="truncate text-slate-500 dark:text-[#A3ADC2]"
                  >
                    {cert.credentialId ? `ID: ${cert.credentialId}` : cert.category}
                  </span>
                  <span className="shrink-0 text-[#765BFF] dark:text-[#24D6B1]">
                    Inspect
                  </span>
                </div>
              </TiltCard>
            ))}
          </div>
        )}
      </div>

      {/* Credential Detail Preview Modal */}
      <AnimatePresence>
        {selectedCredential && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedCredential(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="credential-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7 dark:border-white/15 dark:bg-[#0F1728]"
            >
              <button
                type="button"
                onClick={() => setSelectedCredential(null)}
                aria-label="Close credential details"
                className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-600 dark:border-white/10 dark:text-[#A3ADC2]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 pr-10">
                <IssuerEmblem group={selectedCredential.filterGroup} />
                <div>
                  <div className="font-mono text-xs font-semibold text-slate-800 dark:text-[#F5F7FF]">
                    {selectedCredential.issuer}
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 dark:text-[#A3ADC2]">
                    {selectedCredential.category}
                  </div>
                </div>
              </div>

              <h3
                id="credential-modal-title"
                className="mt-4 font-display text-xl font-bold text-slate-950 dark:text-[#F5F7FF]"
              >
                {selectedCredential.title}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${typeStyles[selectedCredential.credentialType]}`}
                >
                  {selectedCredential.credentialType}
                </span>
                {selectedCredential.issued && (
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:bg-white/[0.06] dark:text-[#A3ADC2]">
                    Issued {selectedCredential.issued}
                  </span>
                )}
              </div>

              <div className="mt-5">
                <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-[#A3ADC2]">
                  Skills Covered
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedCredential.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F5F7FF]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {selectedCredential.credentialId && (
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-[#090D18]">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-slate-500 uppercase dark:text-[#A3ADC2]">
                        Credential ID
                      </div>
                      <div className="mt-0.5 truncate font-mono text-xs font-medium text-slate-900 dark:text-[#F5F7FF]">
                        {selectedCredential.credentialId}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyId(selectedCredential.credentialId!)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-[#151D30] dark:text-[#F5F7FF]"
                    >
                      {copiedId ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#24D6B1]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
                {selectedCredential.verificationUrl ? (
                  <a
                    href={selectedCredential.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#765BFF] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#6446ff]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Verify Credential
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-[#A3ADC2]">
                    <ShieldCheck className="h-4 w-4 text-[#24D6B1]" />
                    <span>
                      {selectedCredential.credentialId
                        ? 'Verification link unavailable — ID on file'
                        : 'Verification link unavailable — Certificate recorded'}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
