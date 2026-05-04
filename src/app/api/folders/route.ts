import { NextResponse } from "next/server";

import { isAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializeFolder } from "@/lib/serializers";
import { folderSchema } from "@/lib/validators";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const folders = await prisma.folder.findMany({
    include: {
      _count: {
        select: {
          products: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(folders.map(serializeFolder));
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = folderSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Dados inválidos." },
      { status: 400 }
    );
  }

  const folder = await prisma.folder.create({
    data: parsed.data,
    include: {
      _count: {
        select: {
          products: true,
        },
      },
    },
  });

  return NextResponse.json(serializeFolder(folder), { status: 201 });
}
