import React from 'react';
import { ArrowDown, ArrowRight, Cloud, Database, Monitor, Server, ShieldCheck } from 'lucide-react';

export interface ArchitectureLayer {
  stage: 'Frontend' | 'Backend / API' | 'Auth & Integrations' | 'Database' | 'Deployment';
  items: string[];
}

interface ArchitectureDiagramProps {
  layers: ArchitectureLayer[];
  accentColor: string;
}

const stageIcons: Record<ArchitectureLayer['stage'], React.FC<{ className?: string }>> = {
  Frontend: Monitor,
  'Backend / API': Server,
  'Auth & Integrations': ShieldCheck,
  Database: Database,
  Deployment: Cloud,
};

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  layers,
  accentColor,
}) => {
  return (
    <div
      className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-6 dark:border-white/10 dark:bg-[#090D18]/80"
      aria-label="System architecture diagram"
    >
      <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-2">
        {layers.map((layer, index) => {
          const Icon = stageIcons[layer.stage];
          const isLast = index === layers.length - 1;
          return (
            <React.Fragment key={layer.stage}>
              <div className="flex flex-1 flex-col rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-sm dark:border-white/10 dark:bg-[#151D30]">
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-700 uppercase dark:text-[#F5F7FF]">
                    {layer.stage}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {layer.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#A3ADC2]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {!isLast && (
                <div className="flex items-center justify-center text-slate-400 dark:text-[#A3ADC2]/60">
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 shrink-0 lg:block" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
