export interface Dress {
    id: string;
    name: string;
    description: string;
    price: number;
    style: "Modern" | "Classic" | "Boho" | "Ballgown";
    image: string;
    sku: string;
}

export const DRESSES: Dress[] = [
    {
        id: "dress-001",
        name: "The Celestial",
        description: "A dreamy tulle ballgown with scattered pearl details and a soft sweetheart neckline. Perfect for fairytale weddings.",
        price: 3200,
        style: "Ballgown",
        image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=1000&auto=format&fit=crop",
        sku: "CLS-2024-001"
    },
    {
        id: "dress-002",
        name: "Modern Minimalist",
        description: "Sleek satin mermaid silhouette with architectural bowing at the back. For the contemporary bride.",
        price: 2400,
        style: "Modern",
        image: "https://images.unsplash.com/photo-1512413914633-b5043f4041ea?q=80&w=1000&auto=format&fit=crop",
        sku: "MDN-2024-088"
    },
    {
        id: "dress-003",
        name: "Bohemian Rhapsody",
        description: "Hand-crocheted lace overlay with bell sleeves and a deep V-neck. Effortlessly chic for outdoor venues.",
        price: 1800,
        style: "Boho",
        image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=1000&auto=format&fit=crop",
        sku: "BOH-2024-112"
    },
    {
        id: "dress-004",
        name: "Royal Elegance",
        description: "Long-sleeved Chantilly lace gown with a cathedral length train and button details down the back.",
        price: 4500,
        style: "Classic",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop",
        sku: "CLS-2024-004"
    },
];
