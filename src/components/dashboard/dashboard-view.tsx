"use client";

import { useState } from "react";
import { FolderPlusIcon, SearchIcon, SparklesIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { FolderCard } from "@/components/folders/folder-card";
import { FolderForm } from "@/components/folders/folder-form";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { apiFetch } from "@/lib/api";
import type { FolderListItem } from "@/lib/types";

export function DashboardView({ folders }: { folders: FolderListItem[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedFolder, setSelectedFolder] = useState<FolderListItem | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const filteredFolders = folders.filter((folder) => {
    const haystack = `${folder.title} ${folder.description ?? ""} ${folder.createdBy}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  async function handleDelete(folder: FolderListItem) {
    try {
      await apiFetch(`/api/folders/${folder.id}`, { method: "DELETE" });
      toast.success("Pasta excluída com sucesso.");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao excluir a pasta.");
    }
  }

  function openEdit(folder: FolderListItem) {
    setSelectedFolder(folder);
    setEditOpen(true);
  }

  return (
    <div className="space-y-8">
      <section className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-xl shadow-black/20">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="text-sm text-zinc-400">
                Pastas privadas para sonhos do dia a dia, compras planejadas e desejos compartilhados.
              </p>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-500">
                <span>{folders.length} pastas</span>
                <Separator orientation="vertical" className="h-4 bg-white/10" />
                <span>{folders.reduce((total, folder) => total + folder.productCount, 0)} produtos</span>
              </div>
            </div>
            <FolderForm
              trigger={
                <Button>
                  <FolderPlusIcon />
                  Nova pasta
                </Button>
              }
            />
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-xl shadow-black/20">
          <div className="space-y-3">
            <p className="text-sm font-medium text-zinc-200">Buscar pastas</p>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Digite nome, descrição ou criador"
                className="border-white/10 bg-white/[0.03] pl-9"
              />
            </div>
          </div>
        </div>
      </section>

      {filteredFolders.length ? (
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredFolders.map((folder) => (
            <FolderCard
              key={folder.id}
              folder={folder}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          ))}
        </section>
      ) : (
        <EmptyState
          icon={<SparklesIcon className="size-6" />}
          title={folders.length ? "Nenhuma pasta encontrada" : "Sua primeira pasta começa aqui"}
          description={
            folders.length
              ? "Ajuste a busca para encontrar uma pasta existente."
              : "Crie uma pasta para separar categorias de desejos, prioridades e planos do casal."
          }
          action={
            folders.length ? null : (
              <FolderForm
                trigger={
                  <Button>
                    <FolderPlusIcon />
                    Criar primeira pasta
                  </Button>
                }
              />
            )
          }
        />
      )}

      <FolderForm
        folder={selectedFolder}
        open={editOpen}
        onOpenChange={(nextOpen) => {
          setEditOpen(nextOpen);
          if (!nextOpen) {
            setSelectedFolder(null);
          }
        }}
      />
    </div>
  );
}
