import { toast } from "sonner";

export async function apiFetch<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const response = await fetch(input, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.error || "Algo deu errado ao processar a requisição.");
  }

  return payload as T;
}

export async function runWithToast<T>(promise: Promise<T>, successMessage: string) {
  try {
    const data = await promise;
    toast.success(successMessage);
    return data;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro inesperado.";
    toast.error(message);
    throw error;
  }
}
