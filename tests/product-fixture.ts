import type { ShopProduct } from "../lib/catalog";
// Test-only record for preserving the admin validation contract. Never seeded.
export const validationProduct: ShopProduct = {
  id: "test-only",
  slug: "validation-only",
  name: "Validation fixture",
  description: "<p>Test only</p>",
  category: "Test",
  material: "",
  care: "",
  basePrice: 100,
  active: false,
  featured: false,
  onSale: false,
  salePrice: null,
  saleStart: null,
  saleEnd: null,
  createdAt: "2026-01-01T00:00:00.000Z",
  variants: [
    {
      id: "test-variant",
      color: "Black",
      colorHex: "#111111",
      size: "M",
      sku: "TEST-ONLY",
      stock: 0,
      reserved: 0,
      priceOverride: null,
      active: false,
      images: [],
    },
  ],
};
