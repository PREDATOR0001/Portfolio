import React, { useState } from 'react';
import type { MockupVariant } from '../data/portfolio';

interface ProjectMockupProps {
  variant: MockupVariant;
  accentColor: string;
  imageSrc?: string;
  imageAlt?: string;
  liveUrl?: string;
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({
  variant,
  accentColor,
  imageSrc,
  imageAlt,
  liveUrl,
}) => {
  const [imageError, setImageError] = useState(false);

  const derivedDomain = liveUrl
    ? liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : undefined;

  const domainLabel: Record<MockupVariant, string> = {
    recruitment: 'www.rozgaaradda.com',
    mentorship: 'mentor-connect-v1.onrender.com',
    reclaim: 'reclaim-hub · workspace',
    queue: 'token-hub',
    'asset-vault': 'asset-vault',
    mivlo: 'mivlo · ai saas',
    automotive: 'hyper-wheel',
    comparison: 'college-discover',
  };

  const showImage = Boolean(imageSrc) && !imageError;

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#090D18] text-[#F5F7FF] shadow-inner ${
        showImage ? '' : 'p-3.5'
      }`}
    >
      <div
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full opacity-30 blur-2xl transition-transform duration-500 group-hover:scale-125"
        style={{ background: accentColor }}
      />

      {/* Window Chrome */}
      <div
        className={`relative z-10 flex shrink-0 items-center justify-between border-b border-white/10 ${
          showImage ? 'bg-[#0F1728]/95 px-3.5 py-2' : 'mb-3 pb-2'
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <div className="truncate px-2 font-mono text-[8px] tracking-wider text-[#A3ADC2] uppercase">
          {derivedDomain || domainLabel[variant]}
        </div>
        <div className="h-2 w-8 shrink-0 rounded-full bg-white/10" />
      </div>

      {showImage ? (
        <div className="relative min-h-0 flex-1 overflow-hidden bg-[#090D18]">
          <img
            src={imageSrc}
            alt={imageAlt || `${derivedDomain || variant} landing page preview`}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <>

      {variant === 'recruitment' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#151D30]/80 px-2.5 py-1.5">
            <div className="flex gap-1.5 font-mono text-[8px]">
              <span className="rounded bg-[#765BFF]/30 px-1.5 py-0.5 text-[#F5F7FF]">
                Candidate
              </span>
              <span className="rounded bg-white/5 px-1.5 py-0.5 text-[#A3ADC2]">
                Recruiter
              </span>
              <span className="rounded bg-white/5 px-1.5 py-0.5 text-[#A3ADC2]">
                Admin RBAC
              </span>
            </div>
            <span className="rounded-full bg-[#24D6B1]/15 px-2 py-0.5 font-mono text-[8px] text-[#24D6B1]">
              LIVE PROD
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 rounded-lg border border-[#765BFF]/35 bg-[#765BFF]/10 p-2.5">
              <div className="flex items-center justify-between font-mono text-[8px] text-[#A3ADC2]">
                <span>GEMINI AI MATCHING</span>
                <span className="text-[#24D6B1]">ACTIVE</span>
              </div>
              <div className="mt-1.5 text-[11px] font-semibold text-[#F5F7FF]">
                Candidate-Job Analysis
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-10/12 rounded-full bg-gradient-to-r from-[#765BFF] to-[#24D6B1] transition-all duration-500 group-hover:w-full" />
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#151D30]/80 p-2">
              <div className="font-mono text-[8px] text-[#A3ADC2]">BILLING</div>
              <div className="font-display text-xs font-semibold text-[#24D6B1]">
                Razorpay
              </div>
              <div className="font-mono text-[8px] text-[#A3ADC2]">Entitlements</div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[8px] text-[#A3ADC2]">
            <span>Firebase · Cloudinary · Resend · PostgreSQL</span>
            <span className="text-[#24D6B1]">AWS EC2</span>
          </div>
        </div>
      )}

      {variant === 'mentorship' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#24D6B1]/30 bg-[#24D6B1]/10 px-2.5 py-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#24D6B1]" />
              <div>
                <div className="text-[10px] font-semibold text-[#F5F7FF]">
                  Mentor-Student Video Call
                </div>
                <div className="font-mono text-[8px] text-[#24D6B1]">
                  ZEGOCLOUD · Video Calling
                </div>
              </div>
            </div>
            <span className="rounded bg-[#24D6B1]/20 px-2 py-0.5 font-mono text-[8px] text-[#24D6B1]">
              WS + ZEGO
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/10 bg-[#151D30]/80 p-2">
              <div className="font-mono text-[8px] text-[#765BFF]">WS MESSAGING</div>
              <div className="mt-1.5 space-y-1 text-[8px]">
                <div className="rounded bg-white/10 px-1.5 py-1 text-[#F5F7FF]">
                  File attachment · Multer
                </div>
                <div className="ml-2 rounded bg-[#765BFF]/25 px-1.5 py-1 text-[#F5F7FF]">
                  Session scheduled
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#151D30]/80 p-2">
              <div className="font-mono text-[8px] text-[#A3ADC2]">NOTES &amp; LIBRARY</div>
              <div className="flex flex-wrap gap-1 font-mono text-[7px]">
                <span className="rounded bg-[#24D6B1]/15 px-1.5 py-0.5 text-[#24D6B1]">
                  Tagged Notes
                </span>
                <span className="rounded bg-[#765BFF]/20 px-1.5 py-0.5 text-[#F5F7FF]">
                  Resources
                </span>
              </div>
              <div className="font-mono text-[8px] text-[#A3ADC2]">Drizzle · Neon PG</div>
            </div>
          </div>
        </div>
      )}

      {variant === 'reclaim' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1.5 font-mono text-[8px]">
            <span className="text-amber-300">Lost &amp; Found Discovery · OpenAPI 3.1</span>
            <span className="text-[#24D6B1]">ORVAL SYNC</span>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-[8px]">
            <div className="rounded-lg border border-white/10 bg-[#151D30]/80 p-2">
              <div className="text-[#A3ADC2]">artifacts/</div>
              <div className="mt-0.5 text-[#F5F7FF]">api-server (Express 5)</div>
              <div className="mt-1 text-amber-300">esbuild CJS</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#151D30]/80 p-2">
              <div className="text-[#A3ADC2]">lib/</div>
              <div className="mt-0.5 text-[#F5F7FF]">api-zod · db · client</div>
              <div className="mt-1 text-[#24D6B1]">Drizzle + Zod</div>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[8px] text-[#A3ADC2]">
            <span>pnpm monorepo workspace</span>
            <span className="text-[#24D6B1]">TS 5.9 Composite</span>
          </div>
        </div>
      )}

      {variant === 'queue' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-2">
            <div>
              <div className="font-mono text-[8px] text-emerald-300">SERVICE QUEUE</div>
              <div className="font-display text-base font-bold text-[#F5F7FF]">
                DIGITAL TOKEN FLOW
              </div>
            </div>
            <span className="rounded-lg bg-[#24D6B1] px-2.5 py-1 font-mono text-[9px] font-bold text-[#090D18]">
              NEXT →
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono text-[8px]">
            {['Vendor Desk', 'Hospital OPD', 'Service Counter'].map((dept) => (
              <div
                key={dept}
                className="rounded-lg border border-white/10 bg-[#151D30]/80 p-2"
              >
                <div className="font-semibold text-[#F5F7FF]">{dept}</div>
                <div className="mt-1 text-[#24D6B1]">PostgreSQL</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {variant === 'asset-vault' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-lg border border-sky-400/30 bg-sky-500/10 px-2.5 py-1.5 font-mono text-[8px]">
            <span className="text-sky-300">ASSET REGISTRY &amp; LIFECYCLE</span>
            <span className="text-[#24D6B1]">TRACKED</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/10 bg-[#151D30]/80 p-2.5">
              <div className="font-mono text-[8px] text-[#A3ADC2]">INVENTORY</div>
              <div className="mt-1 text-[11px] font-semibold text-[#F5F7FF]">
                Catalog &amp; Assignment
              </div>
              <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-sky-400/60" />
            </div>
            <div className="rounded-lg border border-white/10 bg-[#151D30]/80 p-2.5">
              <div className="font-mono text-[8px] text-[#A3ADC2]">AUDIT</div>
              <div className="mt-1 text-[11px] font-semibold text-[#F5F7FF]">
                Status History
              </div>
              <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-[#24D6B1]/60" />
            </div>
          </div>
        </div>
      )}

      {variant === 'mivlo' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-lg border border-purple-400/35 bg-purple-500/10 px-2.5 py-1.5 font-mono text-[8px]">
            <span className="text-purple-300">MIVLO · AI SAAS WORKSPACE</span>
            <span className="text-[#24D6B1]">GEN AI</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#151D30]/80 p-2.5">
            <div className="font-mono text-[8px] text-[#A3ADC2]">INTELLIGENT WORKFLOW</div>
            <div className="mt-1 text-[11px] font-semibold text-[#F5F7FF]">
              LLM-Assisted Product Experience
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#765BFF] to-purple-400" />
            </div>
          </div>
        </div>
      )}

      {variant === 'automotive' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-1.5 rounded-lg border border-white/10 bg-[#151D30]/80 px-2.5 py-1.5 font-mono text-[8px]">
            <div className="flex gap-1.5">
              <span className="rounded bg-white/5 px-1.5 py-0.5 text-[#A3ADC2]">
                Budget
              </span>
              <span className="rounded bg-white/5 px-1.5 py-0.5 text-[#A3ADC2]">
                SUV
              </span>
              <span className="rounded bg-rose-500/25 px-1.5 py-0.5 text-rose-200">
                Luxury
              </span>
            </div>
            <span className="text-[#24D6B1]">JWT + PG</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-rose-400/30 bg-rose-500/10 p-2.5">
              <div className="font-mono text-[8px] text-rose-300">BUDGET → LUXURY</div>
              <div className="mt-1 text-[11px] font-semibold text-[#F5F7FF]">
                Vehicle Discovery
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#151D30]/80 p-2.5 font-mono text-[8px]">
              <div className="text-[#A3ADC2]">SPEC COMPARE</div>
              <div className="mt-1 text-[10px] font-semibold text-[#F5F7FF]">
                Saved Shortlist
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === 'comparison' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#151D30]/80 px-2.5 py-1.5 font-mono text-[8px]">
            <span className="text-sky-300">Overview · Courses · Placements · Reviews</span>
            <span className="rounded bg-[#24D6B1]/15 px-1.5 py-0.5 text-[#24D6B1]">
              JWT
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-[#24D6B1]/35 bg-[#24D6B1]/10 p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-[#F5F7FF]">
                  Compare View
                </span>
                <span className="rounded bg-[#24D6B1] px-1.5 py-0.5 font-mono text-[7px] font-bold text-[#090D18]">
                  BEST PICK
                </span>
              </div>
              <div className="mt-1.5 font-mono text-[8px] text-[#24D6B1]">
                Smart Scoring ↑/↓
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#151D30]/80 p-2.5">
              <div className="font-mono text-[8px] text-[#A3ADC2]">USER PROFILE</div>
              <div className="mt-1 text-[10px] font-semibold text-[#F5F7FF]">
                Saved Colleges ★
              </div>
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
};
