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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { apiFetch } from "@/lib/api";
import {
  DEFAULT_CREATORS,
  PRODUCT_PRIORITY_OPTIONS,
  PRODUCT_STATUS_OPTIONS,
} from "@/lib/constants";
import type { ProductItem } from "@/lib/types";

type ProductFormProps = {
  folderId: string;
  product?: ProductItem | null;
  trigger?: React.ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

type ProductFormState = {
  name: string;
  description: string;
  productUrl: string;
  coverImageUrl?: string;
  price: string;
  createdBy: string;
  priority?: "LOW" | "MEDIUM" | "HIGH";
  status: "WANTED" | "PURCHASED" | "ARCHIVED";
};

const initialState: ProductFormState = {
  name: "",
  description: "",
  productUrl: "",
  coverImageUrl: undefined,
  price: "",
  createdBy: DEFAULT_CREATORS[0],
  priority: undefined,
  status: "WANTED",
};

export function ProductForm({
  folderId,
  product,
  trigger,
  open: controlledOpen,
  onOpenChange,
}: ProductFormProps) {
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
        <ProductFormContent
          key={product?.id ?? "new-product"}
          folderId={folderId}
          product={product}
          onClose={() => handleOpenChange(false)}
        />
      ) : null}
    </Dialog>
  );
}

function ProductFormContent({
  folderId,
  product,
  onClose,
}: {
  folderId: string;
  product?: ProductItem | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState<ProductFormState>(
    product
      ? {
          name: product.name,
          description: product.description,
          productUrl: product.productUrl,
          coverImageUrl: product.coverImageUrl ?? undefined,
          price: product.price ?? "",
          createdBy: product.createdBy,
          priority: product.priority ?? undefined,
          status: product.status,
        }
      : initialState
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setLoading(true);
      const payload = {
        folderId,
        ...values,
      };

      if (product) {
        await apiFetch(`/api/products/${product.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        toast.success("Produto atualizado com sucesso.");
      } else {
        await apiFetch("/api/products", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Produto criado com sucesso.");
      }

      onClose();
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao salvar o produto.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DialogContent className="max-w-3xl border border-white/10 bg-zinc-950 p-0 text-zinc-50">
      <form onSubmit={handleSubmit}>
        <DialogHeader className="px-6 pt-6">
          <DialogTitle>{product ? "Editar produto" : "Novo produto"}</DialogTitle>
          <DialogDescription>
            Cadastre um item com link, contexto, prioridade e imagem para revisitar depois.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-5 px-6 py-5">
          <ImageUploadField
            value={values.coverImageUrl}
            onChange={(coverImageUrl) => setValues((current) => ({ ...current, coverImageUrl }))}
            label="Imagem do produto"
          />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="product-name">Nome do produto</Label>
              <Input
                id="product-name"
                value={values.name}
                onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
                placeholder="Ex: Air Fryer, Kindle, mala de viagem"
                className="border-white/10 bg-white/[0.03]"
                required
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="product-description">Descrição</Label>
              <Textarea
                id="product-description"
                value={values.description}
                onChange={(event) =>
                  setValues((current) => ({ ...current, description: event.target.value }))
                }
                placeholder="Tamanho, cor, uso desejado, observações ou motivos."
                className="min-h-28 border-white/10 bg-white/[0.03]"
                required
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="product-url">Link do produto</Label>
              <Input
                id="product-url"
                type="url"
                value={values.productUrl}
                onChange={(event) =>
                  setValues((current) => ({ ...current, productUrl: event.target.value }))
                }
                placeholder="https://..."
                className="border-white/10 bg-white/[0.03]"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="product-price">Preço</Label>
              <Input
                id="product-price"
                inputMode="decimal"
                value={values.price}
                onChange={(event) => setValues((current) => ({ ...current, price: event.target.value }))}
                placeholder="Ex: 899,90"
                className="border-white/10 bg-white/[0.03]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="product-createdBy">Criado por</Label>
              <Input
                id="product-createdBy"
                list="product-creators"
                value={values.createdBy}
                onChange={(event) =>
                  setValues((current) => ({ ...current, createdBy: event.target.value }))
                }
                className="border-white/10 bg-white/[0.03]"
                required
              />
              <datalist id="product-creators">
                {DEFAULT_CREATORS.map((creator) => (
                  <option key={creator} value={creator} />
                ))}
              </datalist>
            </div>
            <div className="space-y-2">
              <Label>Prioridade</Label>
              <Select
                value={values.priority ?? null}
                onValueChange={(priority) =>
                  setValues((current) => ({
                    ...current,
                    priority: (priority ?? undefined) as ProductFormState["priority"],
                  }))
                }
              >
                <SelectTrigger className="w-full border-white/10 bg-white/[0.03]">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent className="border border-white/10 bg-zinc-950 text-zinc-50">
                  {PRODUCT_PRIORITY_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={values.status}
                onValueChange={(status) =>
                  setValues((current) => ({
                    ...current,
                    status: (status ?? "WANTED") as ProductFormState["status"],
                  }))
                }
              >
                <SelectTrigger className="w-full border-white/10 bg-white/[0.03]">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent className="border border-white/10 bg-zinc-950 text-zinc-50">
                  {PRODUCT_STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 border-t border-white/10 bg-white/[0.02] px-6 py-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? <Loader2Icon className="animate-spin" /> : product ? <SaveIcon /> : <PlusIcon />}
            {loading ? "Salvando..." : product ? "Salvar alterações" : "Criar produto"}
          </Button>
        </div>
      </form>
    </DialogContent>
  );
}
