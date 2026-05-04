import Link from "next/link";
import { FolderXIcon } from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

export default function FolderNotFound() {
  return (
    <AppShell
      title="Pasta não encontrada"
      description="O item pode ter sido removido ou o link ficou desatualizado."
    >
      <EmptyState
        icon={<FolderXIcon className="size-6" />}
        title="Nada por aqui"
        description="Volte ao painel principal para abrir outra pasta ou criar uma nova coleção."
        action={
          <Button render={<Link href="/dashboard" />}>
            Voltar ao dashboard
          </Button>
        }
      />
    </AppShell>
  );
}
