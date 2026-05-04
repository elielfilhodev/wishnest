import type { ReactNode } from "react";
import { HeartHandshakeIcon } from "lucide-react";

import { LogoutButton } from "@/components/layout/logout-button";
import { GridBackground } from "@/components/ui/grid-background";
import { cn } from "@/lib/utils";

type AppShellProps = {
  title: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function AppShell({
  title,
  description,
  actions,
  children,
  className,
}: AppShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05070f] text-zinc-50">
      <GridBackground />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-2xl shadow-black/20 backdrop-blur xl:p-5">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]">
                <HeartHandshakeIcon className="size-6 text-white" />
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                  WishNest
                </p>
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
                <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">{description}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {actions}
              <LogoutButton />
            </div>
          </div>
        </header>
        <main className={cn("flex-1", className)}>{children}</main>
      </div>
    </div>
  );
}
