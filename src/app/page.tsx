import { redirect } from "next/navigation";

import { PasswordGate } from "@/components/auth/password-gate";
import { GridBackground } from "@/components/ui/grid-background";
import { isAuthenticated } from "@/lib/auth";

export default async function HomePage() {
  if (await isAuthenticated()) {
    redirect("/dashboard");
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05070f] px-4 py-10">
      <GridBackground />
      <div className="relative z-10 w-full max-w-5xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="hidden space-y-6 lg:block">
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
              Lista de desejos pessoal
            </p>
            <h1 className="max-w-xl text-5xl font-semibold tracking-tight text-white">
              Um painel premium para guardar compras futuras com contexto e clareza.
            </h1>
            <p className="max-w-lg text-lg leading-8 text-zinc-400">
              Separe desejos em pastas, acompanhe prioridades, salve links úteis e mantenha tudo organizado para o momento certo.
            </p>
          </div>
          <PasswordGate />
        </div>
      </div>
    </main>
  );
}
