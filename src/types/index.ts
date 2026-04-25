export interface SubImage {
  src: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  price: number;
  category: string;
}

export interface Product {
  id: number;
  title: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  images?: SubImage[];
  rating: number;
  reviews: number;
  price: number;
  category: string;
}
