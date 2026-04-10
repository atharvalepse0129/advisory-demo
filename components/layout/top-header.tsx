import { ReactNode } from "react";

interface TopHeaderProps {
  title: string;
  description: string;
  actions?: ReactNode;
}

export function TopHeader({ title, description, actions }: TopHeaderProps) {
  return (
    <header className="rounded-[32px] border border-white/70 bg-white/85 px-6 py-6 shadow-[0_24px_80px_rgba(15,23,42,0.06)] backdrop-blur">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.34em] text-slate-400">
            Advisory Operations
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-slate-950">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            {description}
          </p>
        </div>
        {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </header>
  );
}
