import { AppShell } from "@/components/layout/app-shell";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializeFolder } from "@/lib/serializers";

export default async function DashboardPage() {
  await requireAuth();

  const folders = await prisma.folder.findMany({
    include: {
      _count: {
        select: {
          products: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <AppShell
      title="Painel de desejos"
      description="Organize pastas temáticas, acompanhe produtos e transforme intenções em planos claros."
    >
      <DashboardView folders={folders.map(serializeFolder)} />
    </AppShell>
  );
}
