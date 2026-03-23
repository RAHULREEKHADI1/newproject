// Product type matching the dummyjson API response
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand?: string;
  thumbnail: string;
  images: string[];
  availabilityStatus: string;
}

// Cart item extends Product with a quantity field
export interface CartItem extends Product {
  quantity: number;
}

// Contact form data shape
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
