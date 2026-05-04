"use client";

import { useState } from "react";
import { Loader2Icon, PlusIcon, SaveIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { ImageUploadField } from "@/components/shared/image-upload-field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DEFAULT_CREATORS } from "@/lib/constants";
import { apiFetch } from "@/lib/api";
import type { FolderListItem } from "@/lib/types";

type FolderFormProps = {
  folder?: FolderListItem | null;
  trigger?: React.ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

type FolderFormState = {
  title: string;
  description: string;
  createdBy: string;
  coverImageUrl?: string;
};

const initialState: FolderFormState = {
  title: "",
  description: "",
  createdBy: DEFAULT_CREATORS[0],
  coverImageUrl: undefined,
};

export function FolderForm({
  folder,
  trigger,
  open: controlledOpen,
  onOpenChange,
}: FolderFormProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;

  function handleOpenChange(nextOpen: boolean) {
    onOpenChange?.(nextOpen);
    setInternalOpen(nextOpen);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger ? <DialogTrigger render={trigger} /> : null}
      {open ? (
        <FolderFormContent
          key={folder?.id ?? "new-folder"}
          folder={folder}
          onClose={() => handleOpenChange(false)}
        />
      ) : null}
    </Dialog>
  );
}

function FolderFormContent({
  folder,
  onClose,
}: {
  folder?: FolderListItem | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState<FolderFormState>(
    folder
      ? {
          title: folder.title,
          description: folder.description ?? "",
          createdBy: folder.createdBy,
          coverImageUrl: folder.coverImageUrl ?? undefined,
        }
      : initialState
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setLoading(true);
      const payload = {
        ...values,
      };

      if (folder) {
        await apiFetch(`/api/folders/${folder.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        toast.success("Pasta atualizada com sucesso.");
      } else {
        await apiFetch("/api/folders", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Pasta criada com sucesso.");
      }

      onClose();
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao salvar a pasta.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DialogContent className="max-w-2xl border border-white/10 bg-zinc-950 p-0 text-zinc-50">
      <form onSubmit={handleSubmit}>
        <DialogHeader className="px-6 pt-6">
          <DialogTitle>{folder ? "Editar pasta" : "Nova pasta"}</DialogTitle>
          <DialogDescription>
            Defina a identidade visual da pasta e quem está organizando essa lista.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-5 px-6 py-5">
          <ImageUploadField
            value={values.coverImageUrl}
            onChange={(coverImageUrl) => setValues((current) => ({ ...current, coverImageUrl }))}
            label="Imagem de capa"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="folder-title">Nome da pasta</Label>
              <Input
                id="folder-title"
                value={values.title}
                onChange={(event) => setValues((current) => ({ ...current, title: event.target.value }))}
                placeholder="Ex: Casa nova, viagens, livros"
                className="border-white/10 bg-white/[0.03]"
                required
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="folder-description">Descrição</Label>
              <Textarea
                id="folder-description"
                value={values.description}
                onChange={(event) =>
                  setValues((current) => ({ ...current, description: event.target.value }))
                }
                placeholder="Contexto, objetivos ou observações sobre esta pasta."
                className="min-h-28 border-white/10 bg-white/[0.03]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="folder-createdBy">Criado por</Label>
              <Input
                id="folder-createdBy"
                list="folder-creators"
                value={values.createdBy}
                onChange={(event) =>
                  setValues((current) => ({ ...current, createdBy: event.target.value }))
                }
                className="border-white/10 bg-white/[0.03]"
                required
              />
              <datalist id="folder-creators">
                {DEFAULT_CREATORS.map((creator) => (
                  <option key={creator} value={creator} />
                ))}
              </datalist>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 border-t border-white/10 bg-white/[0.02] px-6 py-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? <Loader2Icon className="animate-spin" /> : folder ? <SaveIcon /> : <PlusIcon />}
            {loading ? "Salvando..." : folder ? "Salvar alterações" : "Criar pasta"}
          </Button>
        </div>
      </form>
    </DialogContent>
  );
}
