export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    description: string;
    image?: string;
}

export interface Order {
    id: string;
    customer: string;
    items: { productId: string; quantity: number; name: string; price: number }[];
    total: number;
    status: "pending" | "preparing" | "ready" | "delivered";
    createdAt: Date;
}

// Global variable to hold data in memory (server-side)
// Note: This will reset on server restart
const globalForDb = global as unknown as {
    products: Product[];
    orders: Order[];
};

export const db = {
    products: globalForDb.products || [
        {
            id: "1",
            name: "X-Bacon Premium",
            price: 25.9,
            category: "Lanches",
            description: "Pão brioche, burger artesanal 180g, queijo cheddar, bacon crocante e maionese da casa.",
            image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800&q=80",
        },
        {
            id: "2",
            name: "Coca-Cola Lata",
            price: 6.0,
            category: "Bebidas",
            description: "Lata 350ml gelada.",
            image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&q=80",
        },
        {
            id: "3",
            name: "Batata Frita Rústica",
            price: 18.0,
            category: "Acompanhamentos",
            description: "Batatas cortadas à mão com alecrim e páprica.",
            image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=800&q=80",
        },
    ],
    orders: globalForDb.orders || [],
};

if (process.env.NODE_ENV !== "production") {
    globalForDb.products = db.products;
    globalForDb.orders = db.orders;
}
