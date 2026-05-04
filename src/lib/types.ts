export type FolderListItem = {
  id: string;
  title: string;
  description: string | null;
  coverImageUrl: string | null;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  productCount: number;
};

export type ProductItem = {
  id: string;
  folderId: string;
  name: string;
  description: string;
  productUrl: string;
  coverImageUrl: string | null;
  price: string | null;
  priority: "LOW" | "MEDIUM" | "HIGH" | null;
  status: "WANTED" | "PURCHASED" | "ARCHIVED";
  createdBy: string;
  createdAt: string;
  updatedAt: string;
};

export type FolderDetail = Omit<FolderListItem, "productCount"> & {
  products: ProductItem[];
};
