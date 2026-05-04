"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HeartHandshakeIcon, Loader2Icon, LockIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function PasswordGate() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(payload?.error || "Senha inválida.");
      }

      localStorage.setItem("wishnest-auth", "true");
      toast.success("Acesso liberado.");
      router.replace("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Falha na autenticação.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-md border-white/10 bg-black/50 shadow-2xl shadow-black/30 backdrop-blur-xl">
      <CardHeader className="space-y-4 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
          <HeartHandshakeIcon className="size-7 text-white" />
        </div>
        <div className="space-y-2">
          <CardTitle className="text-3xl font-semibold tracking-tight text-white">
            WishNest
          </CardTitle>
          <CardDescription className="text-zinc-400">
            Um espaço privado para organizar os desejos do casal com calma, contexto e intenção.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-200" htmlFor="password">
              Senha de acesso
            </label>
            <div className="relative">
              <LockIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500" />
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Digite a senha do app"
                required
                className="h-11 border-white/10 bg-white/[0.03] pl-9 text-white placeholder:text-zinc-500"
              />
            </div>
          </div>
          <Button type="submit" className="h-11 w-full" disabled={isSubmitting}>
            {isSubmitting ? <Loader2Icon className="animate-spin" /> : null}
            {isSubmitting ? "Entrando..." : "Entrar no WishNest"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
