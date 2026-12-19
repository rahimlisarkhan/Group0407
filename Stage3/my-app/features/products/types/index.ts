export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  category: string;
  thumbnail: string;
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export type ProductReview = {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
};

export type ProductDetail = Product & {
  discountPercentage: number;
  stock: number;
  brand?: string;
  tags: string[];
  images: string[];
  availabilityStatus: string;
  warrantyInformation: string;
  shippingInformation: string;
  returnPolicy: string;
  reviews: ProductReview[];
};

export type ProductCategory = {
  slug: string;
  name: string;
  url: string;
};
