"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface Order {
    id: string;
    customer: string;
    items: { productId: string; quantity: number; name: string; price: number }[];
    total: number;
    status: "pending" | "preparing" | "ready" | "delivered";
    createdAt: string;
}

export default function KitchenPage() {
    const [orders, setOrders] = useState<Order[]>([]);

    const fetchOrders = () => {
        fetch("/api/orders")
            .then((res) => res.json())
            .then((data) => {
                // Sort by status priority and time
                const statusPriority = { pending: 0, preparing: 1, ready: 2, delivered: 3 };
                const sorted = data.sort((a: Order, b: Order) => {
                    if (statusPriority[a.status] !== statusPriority[b.status]) {
                        return statusPriority[a.status] - statusPriority[b.status];
                    }
                    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
                });
                setOrders(sorted.filter((o: Order) => o.status !== "delivered"));
            });
    };

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 5000); // Poll every 5 seconds
        return () => clearInterval(interval);
    }, []);

    const updateStatus = async (orderId: string, newStatus: string) => {
        await fetch(`/api/orders/${orderId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: newStatus }),
        });
        fetchOrders();
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "pending":
                return "bg-yellow-500/20 text-yellow-500 border-yellow-500/50";
            case "preparing":
                return "bg-blue-500/20 text-blue-500 border-blue-500/50";
            case "ready":
                return "bg-green-500/20 text-green-500 border-green-500/50";
            default:
                return "bg-secondary";
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case "pending":
                return "Pendente";
            case "preparing":
                return "Preparando";
            case "ready":
                return "Pronto";
            default:
                return status;
        }
    };

    return (
        <div className="min-h-screen p-6">
            <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <Button variant="ghost" size="icon">
                            ←
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold tracking-tight">Cozinha</h1>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
                        <span className="text-sm text-muted-foreground">Pendente</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-blue-500"></span>
                        <span className="text-sm text-muted-foreground">Preparando</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-green-500"></span>
                        <span className="text-sm text-muted-foreground">Pronto</span>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {orders.map((order) => (
                    <Card
                        key={order.id}
                        className={`flex flex-col justify-between border-2 ${getStatusColor(
                            order.status
                        ).split(" ")[2]}`}
                    >
                        <div className="space-y-4">
                            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                <span className="font-bold text-lg">#{order.id.substring(0, 4)}</span>
                                <span
                                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium border ${getStatusColor(
                                        order.status
                                    )}`}
                                >
                                    {getStatusLabel(order.status)}
                                </span>
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground mb-2">Cliente: {order.customer}</p>
                                <ul className="space-y-2">
                                    {order.items.map((item, idx) => (
                                        <li key={idx} className="flex justify-between text-sm">
                                            <span>
                                                {item.quantity}x {item.name}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="mt-6 grid gap-2">
                            {order.status === "pending" && (
                                <Button
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                    onClick={() => updateStatus(order.id, "preparing")}
                                >
                                    Iniciar Preparo
                                </Button>
                            )}
                            {order.status === "preparing" && (
                                <Button
                                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                                    onClick={() => updateStatus(order.id, "ready")}
                                >
                                    Marcar como Pronto
                                </Button>
                            )}
                            {order.status === "ready" && (
                                <Button
                                    className="w-full bg-secondary hover:bg-secondary/80"
                                    onClick={() => updateStatus(order.id, "delivered")}
                                >
                                    Entregar
                                </Button>
                            )}
                        </div>
                    </Card>
                ))}
                {orders.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 text-muted-foreground">
                        <p className="text-lg">Nenhum pedido ativo no momento.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
