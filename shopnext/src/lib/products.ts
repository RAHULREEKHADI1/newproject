import { Product } from "@/types";

// Mock data sourced from https://dummyjson.com/c/bd64-8f6d-41b5-8f61
export const products: Product[] = [
  {
    id: 1,
    title: "Essence Mascara Lash Princess",
    description:
      "A popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
    category: "beauty",
    price: 9.99,
    discountPercentage: 10.48,
    rating: 2.56,
    stock: 99,
    tags: ["beauty", "mascara"],
    brand: "Essence",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 2,
    title: "Eyeshadow Palette with Mirror",
    description:
      "A versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.",
    category: "beauty",
    price: 19.99,
    discountPercentage: 18.19,
    rating: 2.86,
    stock: 34,
    tags: ["beauty", "eyeshadow"],
    brand: "Glamour Beauty",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 3,
    title: "Powder Canister",
    description:
      "A finely milled setting powder designed to set makeup and control shine. Lightweight and translucent formula provides a smooth matte finish.",
    category: "beauty",
    price: 14.99,
    discountPercentage: 9.84,
    rating: 4.64,
    stock: 89,
    tags: ["beauty", "face powder"],
    brand: "Velvet Touch",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 4,
    title: "Red Lipstick",
    description:
      "A classic and bold choice for adding a pop of color to your lips. Creamy and pigmented formula provides a vibrant and long-lasting finish.",
    category: "beauty",
    price: 12.99,
    discountPercentage: 12.16,
    rating: 4.36,
    stock: 91,
    tags: ["beauty", "lipstick"],
    brand: "Chic Cosmetics",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 5,
    title: "Red Nail Polish",
    description:
      "A rich and glossy red hue for vibrant and polished nails. Quick-drying formula provides a salon-quality finish at home.",
    category: "beauty",
    price: 8.99,
    discountPercentage: 11.44,
    rating: 4.32,
    stock: 79,
    tags: ["beauty", "nail polish"],
    brand: "Nail Couture",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 6,
    title: "Calvin Klein CK One",
    description:
      "A classic unisex fragrance, known for its fresh and clean scent. Versatile fragrance suitable for everyday wear.",
    category: "fragrances",
    price: 49.99,
    discountPercentage: 1.89,
    rating: 4.37,
    stock: 29,
    tags: ["fragrances", "perfumes"],
    brand: "Calvin Klein",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 7,
    title: "Chanel Coco Noir Eau De",
    description:
      "An elegant and mysterious fragrance featuring notes of grapefruit, rose, and sandalwood. Perfect for evening occasions.",
    category: "fragrances",
    price: 129.99,
    discountPercentage: 16.51,
    rating: 4.26,
    stock: 58,
    tags: ["fragrances", "perfumes"],
    brand: "Chanel",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 8,
    title: "Dior J'adore",
    description:
      "A luxurious and floral fragrance, known for its blend of ylang-ylang, rose, and jasmine. Embodies femininity and sophistication.",
    category: "fragrances",
    price: 89.99,
    discountPercentage: 14.72,
    rating: 3.8,
    stock: 98,
    tags: ["fragrances", "perfumes"],
    brand: "Dior",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 9,
    title: "Dolce Shine Eau de",
    description:
      "A vibrant and fruity fragrance featuring notes of mango, jasmine, and blonde woods. A joyful and youthful scent.",
    category: "fragrances",
    price: 69.99,
    discountPercentage: 0.62,
    rating: 3.96,
    stock: 4,
    tags: ["fragrances", "perfumes"],
    brand: "Dolce & Gabbana",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/1.webp",
    ],
    availabilityStatus: "Low Stock",
  },
  {
    id: 10,
    title: "Gucci Bloom Eau de",
    description:
      "A floral and captivating fragrance with notes of tuberose, jasmine, and Rangoon creeper. A modern and romantic scent.",
    category: "fragrances",
    price: 79.99,
    discountPercentage: 14.39,
    rating: 2.74,
    stock: 91,
    tags: ["fragrances", "perfumes"],
    brand: "Gucci",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 11,
    title: "Annibale Colombo Bed",
    description:
      "A luxurious and elegant bed frame, crafted with high-quality materials for a comfortable and stylish bedroom.",
    category: "furniture",
    price: 1899.99,
    discountPercentage: 8.57,
    rating: 4.77,
    stock: 88,
    tags: ["furniture", "beds"],
    brand: "Annibale Colombo",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 12,
    title: "Annibale Colombo Sofa",
    description:
      "A sophisticated and comfortable seating option featuring exquisite design and premium upholstery for your living room.",
    category: "furniture",
    price: 2499.99,
    discountPercentage: 14.4,
    rating: 3.92,
    stock: 60,
    tags: ["furniture", "sofas"],
    brand: "Annibale Colombo",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 13,
    title: "Bedside Table African Cherry",
    description:
      "A stylish and functional addition to your bedroom, providing convenient storage space and a touch of elegance.",
    category: "furniture",
    price: 299.99,
    discountPercentage: 19.09,
    rating: 2.87,
    stock: 64,
    tags: ["furniture", "bedside tables"],
    brand: "Furniture Co.",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 14,
    title: "Knoll Saarinen Executive Chair",
    description:
      "A modern and ergonomic chair, perfect for your office or conference room with its timeless design.",
    category: "furniture",
    price: 499.99,
    discountPercentage: 2.01,
    rating: 4.88,
    stock: 26,
    tags: ["furniture", "office chairs"],
    brand: "Knoll",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 15,
    title: "Wooden Bathroom Sink With Mirror",
    description:
      "A unique and stylish addition to your bathroom, featuring a wooden sink countertop and a matching mirror.",
    category: "furniture",
    price: 799.99,
    discountPercentage: 8.8,
    rating: 3.59,
    stock: 7,
    tags: ["furniture", "bathroom"],
    brand: "Bath Trends",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/1.webp",
    ],
    availabilityStatus: "Low Stock",
  },
  {
    id: 16,
    title: "Apple",
    description:
      "Fresh and crisp apples, perfect for snacking or incorporating into various recipes.",
    category: "groceries",
    price: 1.99,
    discountPercentage: 12.62,
    rating: 4.19,
    stock: 8,
    tags: ["fruits"],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/apple/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 17,
    title: "Beef Steak",
    description:
      "High-quality beef steak, great for grilling or cooking to your preferred level of doneness.",
    category: "groceries",
    price: 12.99,
    discountPercentage: 9.61,
    rating: 4.47,
    stock: 86,
    tags: ["meat"],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp",
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/beef-steak/1.webp",
    ],
    availabilityStatus: "In Stock",
  },
  {
    id: 18,
    title: "Kiwi",
    description:
      "Nutrient-rich kiwi, perfect for snacking or adding a tropical twist to your dishes.",
    category: "groceries",
    price: 2.49,
    discountPercentage: 15.22,
    rating: 4.93,
    stock: 99,
    tags: ["fruits"],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/kiwi/thumbnail.webp",
    images: ["https://cdn.dummyjson.com/product-images/groceries/kiwi/1.webp"],
    availabilityStatus: "In Stock",
  },
];

// Get all unique categories from products
export function getCategories(): string[] {
  const cats = products.map((p) => p.category);
  return ["all", ...Array.from(new Set(cats))];
}

// Get products filtered by category
export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

// Get a single product by ID
export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

// Get featured products (top rated)
export function getFeaturedProducts(limit = 8): Product[] {
  return [...products].sort((a, b) => b.rating - a.rating).slice(0, limit);
}
