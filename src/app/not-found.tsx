import Link from "next/link";
import { CompassIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { GridBackground } from "@/components/ui/grid-background";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05070f] px-4 py-8">
      <GridBackground />
      <div className="relative z-10 w-full max-w-xl">
        <EmptyState
          icon={<CompassIcon className="size-6" />}
          title="Página não encontrada"
          description="O caminho solicitado não existe mais ou nunca foi criado."
          action={<Button render={<Link href="/" />}>Voltar ao início</Button>}
        />
      </div>
    </main>
  );
}
