"use client";

import Link from "next/link";
import { CalendarDaysIcon, FolderOpenIcon, MoreHorizontalIcon, Package2Icon, PencilIcon, Trash2Icon, UserRoundIcon } from "lucide-react";

import { CoverImage } from "@/components/shared/cover-image";
import { DeleteConfirmDialog } from "@/components/ui/delete-confirm-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate } from "@/lib/format";
import type { FolderListItem } from "@/lib/types";

type FolderCardProps = {
  folder: FolderListItem;
  onEdit: (folder: FolderListItem) => void;
  onDelete: (folder: FolderListItem) => Promise<void>;
};

export function FolderCard({ folder, onEdit, onDelete }: FolderCardProps) {
  return (
    <Card className="group overflow-hidden border-white/10 bg-white/[0.03] shadow-xl shadow-black/20 transition-transform duration-200 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.04]">
      <div className="relative h-52 overflow-hidden">
        <CoverImage src={folder.coverImageUrl} alt={folder.title} priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute top-4 right-4">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" size="icon-sm" className="bg-black/40 backdrop-blur">
                  <MoreHorizontalIcon />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="border border-white/10 bg-zinc-950 text-zinc-50">
              <DropdownMenuItem onClick={() => onEdit(folder)}>
                <PencilIcon />
                Editar
              </DropdownMenuItem>
              <DeleteConfirmDialog
                trigger={
                  <button className="flex w-full items-center gap-1.5 rounded-md px-1.5 py-1 text-sm text-red-300 hover:bg-red-500/10">
                    <Trash2Icon className="size-4" />
                    Excluir
                  </button>
                }
                title="Excluir pasta"
                description={`A pasta "${folder.title}" e todos os produtos dela serão removidos.`}
                onConfirm={() => onDelete(folder)}
              />
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
          <Badge className="border border-white/10 bg-white/10 text-zinc-100 backdrop-blur">
            {folder.createdBy}
          </Badge>
          <Badge variant="secondary" className="bg-black/45 text-zinc-100 backdrop-blur">
            {folder.productCount} itens
          </Badge>
        </div>
      </div>
      <CardHeader className="space-y-3">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold tracking-tight text-white">{folder.title}</h3>
          <p className="min-h-10 text-sm leading-6 text-zinc-400">
            {folder.description || "Uma coleção privada para organizar ideias, referências e futuras compras."}
          </p>
        </div>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm text-zinc-400">
        <div className="flex items-center gap-2">
          <UserRoundIcon className="size-4" />
          <span>{folder.createdBy}</span>
        </div>
        <div className="flex items-center gap-2">
          <Package2Icon className="size-4" />
          <span>{folder.productCount} produtos cadastrados</span>
        </div>
        <div className="flex items-center gap-2">
          <CalendarDaysIcon className="size-4" />
          <span>Criada em {formatDate(folder.createdAt)}</span>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-3">
        <Button variant="outline" onClick={() => onEdit(folder)}>
          <PencilIcon />
          Editar
        </Button>
        <Button render={<Link href={`/folders/${folder.id}`} />}>
          <FolderOpenIcon />
          Abrir pasta
        </Button>
      </CardFooter>
    </Card>
  );
}
