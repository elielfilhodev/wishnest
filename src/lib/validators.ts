import { z } from "zod";

const emptyToUndefined = (value: string) => {
  const trimmed = value.trim();
  return trimmed.length === 0 ? undefined : trimmed;
};

export const folderSchema = z.object({
  title: z.string().trim().min(2, "Informe um nome com pelo menos 2 caracteres."),
  description: z
    .string()
    .trim()
    .max(240, "A descrição pode ter no máximo 240 caracteres.")
    .optional()
    .transform((value) => (value ? emptyToUndefined(value) : undefined)),
  coverImageUrl: z
    .string()
    .trim()
    .url("Informe uma URL de imagem válida.")
    .optional()
    .or(z.literal(""))
    .transform((value) => (value ? value : undefined)),
  createdBy: z.string().trim().min(2, "Informe quem criou esta pasta."),
});

export const productSchema = z.object({
  folderId: z.string().trim().min(1, "Pasta inválida."),
  name: z.string().trim().min(2, "Informe o nome do produto."),
  description: z
    .string()
    .trim()
    .min(4, "Adicione uma descrição curta do produto.")
    .max(400, "A descrição pode ter no máximo 400 caracteres."),
  productUrl: z.url("Informe um link válido para o produto."),
  coverImageUrl: z
    .string()
    .trim()
    .url("Informe uma URL de imagem válida.")
    .optional()
    .or(z.literal(""))
    .transform((value) => (value ? value : undefined)),
  price: z
    .union([z.number(), z.nan(), z.string()])
    .optional()
    .transform((value) => {
      if (typeof value === "number") {
        return Number.isNaN(value) ? undefined : value;
      }

      if (typeof value === "string") {
        const normalized = value.replace(",", ".").trim();
        return normalized ? Number(normalized) : undefined;
      }

      return undefined;
    })
    .refine(
      (value) => value === undefined || (!Number.isNaN(value) && value >= 0),
      "Informe um preço válido."
    ),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
  status: z.enum(["WANTED", "PURCHASED", "ARCHIVED"]).optional(),
  createdBy: z.string().trim().min(2, "Informe quem adicionou este produto."),
});

export type FolderInput = z.infer<typeof folderSchema>;
export type ProductInput = z.infer<typeof productSchema>;
