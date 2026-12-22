export type Listing = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  location: string;
};

export const listings: Listing[] = [
  { id: "laptop-001", title: "Dell Latitude 5420", description: "Business laptop in good working condition.", price: 85000, category: "Electronics", location: "Lahore" },
  { id: "phone-001", title: "Samsung Galaxy A54", description: "Clean condition with charger included.", price: 72000, category: "Electronics", location: "Lahore" },
  { id: "book-001", title: "Clean Code", description: "A useful book for software developers.", price: 2500, category: "Books", location: "Lahore" },
  { id: "chair-001", title: "Study Chair", description: "Comfortable chair for a study desk.", price: 9500, category: "Furniture", location: "Lahore" },
  { id: "monitor-001", title: "24-inch LED Monitor", description: "Full HD monitor, suitable for study or work.", price: 28000, category: "Electronics", location: "Lahore" },
  { id: "book-002", title: "You Don't Know JS", description: "JavaScript learning book collection.", price: 3200, category: "Books", location: "Lahore" },
  { id: "table-001", title: "Wooden Study Table", description: "Simple wooden table with storage space.", price: 14500, category: "Furniture", location: "Lahore" },
  { id: "bag-001", title: "Laptop Backpack", description: "Padded backpack with multiple compartments.", price: 4200, category: "Accessories", location: "Lahore" },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(price);
}
