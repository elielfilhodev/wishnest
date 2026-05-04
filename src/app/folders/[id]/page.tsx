import { notFound } from "next/navigation";

import { FolderDetailView } from "@/components/folders/folder-detail-view";
import { AppShell } from "@/components/layout/app-shell";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializeFolderDetail } from "@/lib/serializers";

export default async function FolderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAuth();

  const { id } = await params;
  const folder = await prisma.folder.findUnique({
    where: { id },
    include: {
      products: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  if (!folder) {
    notFound();
  }

  return (
    <AppShell
      title="Detalhes da pasta"
      description="Revise produtos, filtre prioridades e acompanhe o que já foi comprado."
    >
      <FolderDetailView folder={serializeFolderDetail(folder)} />
    </AppShell>
  );
}
