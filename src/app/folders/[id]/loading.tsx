import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function FolderLoading() {
  return (
    <AppShell
      title="Carregando pasta"
      description="Preparando a lista interna e seus produtos."
    >
      <div className="space-y-6">
        <Card className="overflow-hidden border-white/10 bg-white/[0.03] p-0">
          <Skeleton className="h-[320px] w-full" />
        </Card>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Card key={index} className="overflow-hidden border-white/10 bg-white/[0.03] p-0">
              <Skeleton className="h-48 w-full" />
              <div className="space-y-3 p-5">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-9 w-full" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
