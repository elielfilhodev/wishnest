export const SESSION_COOKIE_NAME = "wishnest_session";

export const DEFAULT_CREATORS = ["Eliel", "Adna"] as const;

export const PRODUCT_PRIORITY_OPTIONS = [
  { value: "LOW", label: "Baixa" },
  { value: "MEDIUM", label: "Média" },
  { value: "HIGH", label: "Alta" },
] as const;

export const PRODUCT_STATUS_OPTIONS = [
  { value: "WANTED", label: "Desejado" },
  { value: "PURCHASED", label: "Comprado" },
  { value: "ARCHIVED", label: "Arquivado" },
] as const;

export const DASHBOARD_FILTERS = [
  { value: "all", label: "Todos" },
  { value: "WANTED", label: "Desejados" },
  { value: "PURCHASED", label: "Comprados" },
  { value: "ARCHIVED", label: "Arquivados" },
] as const;
