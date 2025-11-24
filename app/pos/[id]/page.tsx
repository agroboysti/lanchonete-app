"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    image?: string;
}

interface CartItem extends Product {
    quantity: number;
}

export default function POSOrderPage() {
    const params = useParams();
    const router = useRouter();
    const comandaId = params.id as string;

    const [products, setProducts] = useState<Product[]>([]);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [selectedCategory, setSelectedCategory] = useState("Todos");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        fetch("/api/products")
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }, []);

    const categories = ["Todos", ...new Set(products.map((p) => p.category))];
    const filteredProducts =
        selectedCategory === "Todos"
            ? products
            : products.filter((p) => p.category === selectedCategory);

    const addToCart = (product: Product) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: string) => {
        setCart((prev) => prev.filter((item) => item.id !== productId));
    };

    const updateQuantity = (productId: string, delta: number) => {
        setCart((prev) =>
            prev.map((item) => {
                if (item.id === productId) {
                    const newQuantity = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            })
        );
    };

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const handleCheckout = async () => {
        if (cart.length === 0) return;
        setIsLoading(true);

        try {
            await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    customer: `Comanda ${comandaId.substring(0, 4)}`,
                    comandaId,
                    items: cart,
                }),
            });
            setCart([]);
            alert("Pedido adicionado à comanda!");
            router.push("/pos");
        } catch (error) {
            console.error("Failed to place order", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen flex-col md:flex-row overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6">
                <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/pos">
                            <Button variant="ghost" size="icon">
                                ←
                            </Button>
                        </Link>
                        <h1 className="text-2xl font-bold">Adicionar Pedido</h1>
                    </div>
                    <div className="flex gap-2">
                        {categories.map((cat) => (
                            <Button
                                key={cat}
                                variant={selectedCategory === cat ? "primary" : "ghost"}
                                size="sm"
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredProducts.map((product) => (
                        <Card
                            key={product.id}
                            className="cursor-pointer transition-all active:scale-95"
                            hoverEffect
                            onClick={() => addToCart(product)}
                        >
                            <div className="aspect-video w-full overflow-hidden rounded-lg bg-secondary/50 mb-3">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={product.image || "https://placehold.co/600x400/1a1a1a/ffffff?text=No+Image"}
                                    alt={product.name}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <h3 className="font-semibold">{product.name}</h3>
                            <p className="text-primary font-bold">R$ {product.price.toFixed(2)}</p>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Cart Sidebar */}
            <aside className="w-full border-l border-white/10 bg-secondary/20 backdrop-blur-md md:w-96 flex flex-col">
                <div className="p-6 border-b border-white/10">
                    <h2 className="text-xl font-bold">Itens do Pedido</h2>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {cart.length === 0 ? (
                        <div className="text-center text-muted-foreground py-10">
                            Carrinho vazio
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className="flex items-center justify-between gap-4">
                                <div className="flex-1">
                                    <p className="font-medium">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        R$ {item.price.toFixed(2)}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => updateQuantity(item.id, -1)}
                                    >
                                        -
                                    </Button>
                                    <span className="w-4 text-center">{item.quantity}</span>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => updateQuantity(item.id, 1)}
                                    >
                                        +
                                    </Button>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive hover:text-destructive"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    ×
                                </Button>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-6 border-t border-white/10 bg-secondary/40">
                    <div className="flex justify-between items-center mb-4 text-lg font-bold">
                        <span>Total</span>
                        <span>R$ {total.toFixed(2)}</span>
                    </div>
                    <Button
                        className="w-full"
                        size="lg"
                        disabled={cart.length === 0}
                        onClick={handleCheckout}
                        isLoading={isLoading}
                    >
                        Adicionar à Comanda
                    </Button>
                </div>
            </aside>
        </div>
    );
}
