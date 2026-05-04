import { Prisma } from "@prisma/client";
import type { Folder, Product } from "@prisma/client";

import type { FolderDetail, FolderListItem, ProductItem } from "@/lib/types";

type FolderWithCount = Folder & {
  _count: {
    products: number;
  };
};

type FolderWithProducts = Folder & {
  products: Product[];
};

export function serializeFolder(folder: FolderWithCount): FolderListItem {
  return {
    id: folder.id,
    title: folder.title,
    description: folder.description,
    coverImageUrl: folder.coverImageUrl,
    createdBy: folder.createdBy,
    createdAt: folder.createdAt.toISOString(),
    updatedAt: folder.updatedAt.toISOString(),
    productCount: folder._count.products,
  };
}

export function serializeProduct(product: Product): ProductItem {
  return {
    id: product.id,
    folderId: product.folderId,
    name: product.name,
    description: product.description,
    productUrl: product.productUrl,
    coverImageUrl: product.coverImageUrl,
    price: product.price ? product.price.toString() : null,
    priority: product.priority,
    status: product.status,
    createdBy: product.createdBy,
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };
}

export function serializeFolderDetail(folder: FolderWithProducts): FolderDetail {
  return {
    id: folder.id,
    title: folder.title,
    description: folder.description,
    coverImageUrl: folder.coverImageUrl,
    createdBy: folder.createdBy,
    createdAt: folder.createdAt.toISOString(),
    updatedAt: folder.updatedAt.toISOString(),
    products: folder.products.map(serializeProduct),
  };
}

export function numberToPrismaDecimal(value?: number): Prisma.Decimal | undefined {
  if (value === undefined) {
    return undefined;
  }

  return new Prisma.Decimal(value.toFixed(2));
}
