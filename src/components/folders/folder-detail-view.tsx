"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, FilterIcon, PackagePlusIcon, SearchIcon, SparklesIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { CoverImage } from "@/components/shared/cover-image";
import { ProductCard } from "@/components/products/product-card";
import { ProductForm } from "@/components/products/product-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { apiFetch } from "@/lib/api";
import { DASHBOARD_FILTERS } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import type { FolderDetail, ProductItem } from "@/lib/types";

type FolderDetailViewProps = {
  folder: FolderDetail;
};

export function FolderDetailView({ folder }: FolderDetailViewProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [creatorFilter, setCreatorFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const creators = useMemo(
    () => Array.from(new Set(folder.products.map((product) => product.createdBy))),
    [folder.products]
  );

  const filteredProducts = folder.products.filter((product) => {
    const queryMatch = `${product.name} ${product.description}`.toLowerCase().includes(query.toLowerCase());
    const creatorMatch = creatorFilter === "all" || product.createdBy === creatorFilter;
    const statusMatch = statusFilter === "all" || product.status === statusFilter;
    return queryMatch && creatorMatch && statusMatch;
  });

  const groupedByStatus = {
    all: filteredProducts,
    WANTED: filteredProducts.filter((product) => product.status === "WANTED"),
    PURCHASED: filteredProducts.filter((product) => product.status === "PURCHASED"),
    ARCHIVED: filteredProducts.filter((product) => product.status === "ARCHIVED"),
  } as const;

  async function handleDelete(product: ProductItem) {
    try {
      await apiFetch(`/api/products/${product.id}`, { method: "DELETE" });
      toast.success("Produto excluído com sucesso.");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao excluir o produto.");
    }
  }

  function openEdit(product: ProductItem) {
    setSelectedProduct(product);
    setEditOpen(true);
  }

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/25">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative min-h-[280px]">
            <CoverImage src={folder.coverImageUrl} alt={folder.title} priority />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          </div>
          <div className="flex flex-col justify-between gap-6 p-6 lg:p-8">
            <div className="space-y-4">
              <Button variant="outline" render={<Link href="/dashboard" />}>
                <ArrowLeftIcon />
                Voltar ao dashboard
              </Button>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge className="border border-white/10 bg-white/[0.08] text-zinc-100">
                    {folder.createdBy}
                  </Badge>
                  <Badge variant="secondary" className="bg-white/[0.08] text-zinc-200">
                    {folder.products.length} produtos
                  </Badge>
                </div>
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {folder.title}
                </h2>
                <p className="max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
                  {folder.description || "Uma pasta reservada para itens que fazem sentido no futuro, sem pressa."}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="text-sm text-zinc-500">
                Atualizada em {formatDate(folder.updatedAt)}
              </div>
              <ProductForm
                folderId={folder.id}
                trigger={
                  <Button>
                    <PackagePlusIcon />
                    Novo produto
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_220px_220px]">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-xl shadow-black/20">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nome ou descrição"
              className="border-white/10 bg-white/[0.03] pl-9"
            />
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-xl shadow-black/20">
          <p className="mb-2 flex items-center gap-2 text-sm font-medium text-zinc-200">
            <FilterIcon className="size-4" />
            Criador
          </p>
          <Select value={creatorFilter} onValueChange={(value) => setCreatorFilter(value ?? "all")}>
            <SelectTrigger className="w-full border-white/10 bg-white/[0.03]">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent className="border border-white/10 bg-zinc-950 text-zinc-50">
              <SelectItem value="all">Todos</SelectItem>
              {creators.map((creator) => (
                <SelectItem key={creator} value={creator}>
                  {creator}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-xl shadow-black/20">
          <p className="mb-2 flex items-center gap-2 text-sm font-medium text-zinc-200">
            <FilterIcon className="size-4" />
            Status
          </p>
          <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value ?? "all")}>
            <SelectTrigger className="w-full border-white/10 bg-white/[0.03]">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent className="border border-white/10 bg-zinc-950 text-zinc-50">
              {DASHBOARD_FILTERS.map((filter) => (
                <SelectItem key={filter.value} value={filter.value}>
                  {filter.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </section>

      <Tabs defaultValue="all" className="space-y-5">
        <TabsList variant="line" className="flex-wrap">
          {DASHBOARD_FILTERS.map((filter) => (
            <TabsTrigger key={filter.value} value={filter.value}>
              {filter.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {Object.entries(groupedByStatus).map(([status, products]) => (
          <TabsContent key={status} value={status}>
            {products.length ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onEdit={openEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<SparklesIcon className="size-6" />}
                title="Nenhum produto nesta visão"
                description="Cadastre um item novo ou ajuste os filtros para revisar outros desejos."
                action={
                  <ProductForm
                    folderId={folder.id}
                    trigger={
                      <Button>
                        <PackagePlusIcon />
                        Adicionar produto
                      </Button>
                    }
                  />
                }
              />
            )}
          </TabsContent>
        ))}
      </Tabs>

      <ProductForm
        folderId={folder.id}
        product={selectedProduct}
        open={editOpen}
        onOpenChange={(nextOpen) => {
          setEditOpen(nextOpen);
          if (!nextOpen) {
            setSelectedProduct(null);
          }
        }}
      />
    </div>
  );
}
