"use client";

import Link from "next/link";
import { ExternalLinkIcon, MoreHorizontalIcon, PencilIcon, TagIcon, Trash2Icon, UserRoundIcon } from "lucide-react";

import { CoverImage } from "@/components/shared/cover-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { DeleteConfirmDialog } from "@/components/ui/delete-confirm-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { excerpt, formatCurrency, getPriorityLabel, getStatusLabel } from "@/lib/format";
import type { ProductItem } from "@/lib/types";

type ProductCardProps = {
  product: ProductItem;
  onEdit: (product: ProductItem) => void;
  onDelete: (product: ProductItem) => Promise<void>;
};

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  const price = formatCurrency(product.price);
  const priority = getPriorityLabel(product.priority);

  return (
    <Card className="group overflow-hidden border-white/10 bg-white/[0.03] shadow-xl shadow-black/20 transition-transform duration-200 hover:-translate-y-1 hover:border-white/15">
      <div className="relative h-48 overflow-hidden">
        <CoverImage src={product.coverImageUrl} alt={product.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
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
              <DropdownMenuItem onClick={() => onEdit(product)}>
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
                title="Excluir produto"
                description={`O item "${product.name}" será removido desta pasta.`}
                onConfirm={() => onDelete(product)}
              />
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
          <Badge className="border border-white/10 bg-black/45 text-zinc-100 backdrop-blur">
            {getStatusLabel(product.status)}
          </Badge>
          {priority ? (
            <Badge variant="secondary" className="bg-white/12 text-zinc-100">
              Prioridade {priority}
            </Badge>
          ) : null}
        </div>
      </div>
      <CardHeader className="space-y-3">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-white">{product.name}</h3>
          <p className="min-h-10 text-sm leading-6 text-zinc-400">
            {excerpt(product.description, 120)}
          </p>
        </div>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm text-zinc-400">
        <div className="flex items-center gap-2">
          <UserRoundIcon className="size-4" />
          <span>{product.createdBy}</span>
        </div>
        {price ? (
          <div className="flex items-center gap-2">
            <TagIcon className="size-4" />
            <span>{price}</span>
          </div>
        ) : null}
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-3">
        <Button variant="outline" onClick={() => onEdit(product)}>
          <PencilIcon />
          Editar
        </Button>
        <Button render={<Link href={product.productUrl} target="_blank" rel="noreferrer" />}>
          <ExternalLinkIcon />
          Ver produto
        </Button>
      </CardFooter>
    </Card>
  );
}
