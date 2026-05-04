import { NextResponse } from "next/server";

import { isAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializeFolder, serializeFolderDetail } from "@/lib/serializers";
import { folderSchema } from "@/lib/validators";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const { id } = await context.params;
  const folder = await prisma.folder.findUnique({
    where: { id },
    include: {
      products: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  if (!folder) {
    return NextResponse.json({ error: "Pasta não encontrada." }, { status: 404 });
  }

  return NextResponse.json(serializeFolderDetail(folder));
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = folderSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Dados inválidos." },
      { status: 400 }
    );
  }

  try {
    const folder = await prisma.folder.update({
      where: { id },
      data: parsed.data,
      include: {
        _count: {
          select: {
            products: true,
          },
        },
      },
    });

    return NextResponse.json(serializeFolder(folder));
  } catch {
    return NextResponse.json({ error: "Pasta não encontrada." }, { status: 404 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    await prisma.folder.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Pasta não encontrada." }, { status: 404 });
  }
}
