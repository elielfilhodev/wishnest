import { NextResponse } from "next/server";

import { isAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { numberToPrismaDecimal, serializeProduct } from "@/lib/serializers";
import { productSchema } from "@/lib/validators";

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = productSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Dados inválidos." },
      { status: 400 }
    );
  }

  const product = await prisma.product.create({
    data: {
      ...parsed.data,
      price: numberToPrismaDecimal(parsed.data.price),
    },
  });

  return NextResponse.json(serializeProduct(product), { status: 201 });
}
