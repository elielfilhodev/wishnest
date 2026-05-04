"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2Icon, LogOutIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    try {
      setLoading(true);
      await fetch("/api/auth/logout", { method: "POST" });
      localStorage.removeItem("wishnest-auth");
      toast.success("Sessão encerrada.");
      router.replace("/");
      router.refresh();
    } catch {
      toast.error("Não foi possível sair agora.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button variant="outline" onClick={handleLogout} disabled={loading}>
      {loading ? <Loader2Icon className="animate-spin" /> : <LogOutIcon />}
      Sair
    </Button>
  );
}
