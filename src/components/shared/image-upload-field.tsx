"use client";

import { useRef, useState } from "react";
import { ImagePlusIcon, Loader2Icon, Trash2Icon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/shared/cover-image";
import { cn } from "@/lib/utils";

type ImageUploadFieldProps = {
  value?: string | null;
  onChange: (url?: string) => void;
  label: string;
};

export function ImageUploadField({
  value,
  onChange,
  label,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setIsUploading(true);
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || "Falha no upload da imagem.");
      }

      onChange(payload.url);
      toast.success("Imagem enviada com sucesso.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Falha no upload.");
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-200">{label}</p>
        {value ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onChange(undefined)}
          >
            <Trash2Icon />
            Remover
          </Button>
        ) : null}
      </div>
      <div
        className={cn(
          "relative h-44 overflow-hidden rounded-2xl border border-dashed border-white/10 bg-white/[0.03]"
        )}
      >
        <CoverImage src={value} alt={label} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3">
          <div className="text-xs text-zinc-300">
            {value ? "Pré-visualização pronta" : "PNG, JPG, WEBP ou GIF"}
          </div>
          <Button
            type="button"
            variant="secondary"
            onClick={() => inputRef.current?.click()}
            disabled={isUploading}
          >
            {isUploading ? <Loader2Icon className="animate-spin" /> : <ImagePlusIcon />}
            {isUploading ? "Enviando..." : value ? "Trocar imagem" : "Enviar imagem"}
          </Button>
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
