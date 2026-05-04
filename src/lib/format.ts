import { PRODUCT_PRIORITY_OPTIONS, PRODUCT_STATUS_OPTIONS } from "@/lib/constants";

export function formatDate(value: Date | string) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium",
  }).format(new Date(value));
}

export function formatCurrency(value?: number | string | null) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const amount = typeof value === "string" ? Number(value) : value;
  if (Number.isNaN(amount)) {
    return null;
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(amount);
}

export function getPriorityLabel(value?: string | null) {
  return PRODUCT_PRIORITY_OPTIONS.find((option) => option.value === value)?.label ?? null;
}

export function getStatusLabel(value?: string | null) {
  return PRODUCT_STATUS_OPTIONS.find((option) => option.value === value)?.label ?? "Desejado";
}

export function excerpt(text: string, size = 110) {
  if (text.length <= size) {
    return text;
  }

  return `${text.slice(0, size).trim()}...`;
}
