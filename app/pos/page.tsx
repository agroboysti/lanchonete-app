"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

interface Comanda {
    id: string;
    customer: string;
    total: number;
    status: string;
    createdAt: string;
    orders: any[];
}

export default function POSPage() {
    const [comandas, setComandas] = useState<Comanda[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showNewComandaForm, setShowNewComandaForm] = useState(false);
    const [customerName, setCustomerName] = useState("");
    const [hideValues, setHideValues] = useState(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("hideComandaValues") === "true";
        }
        return false;
    });

    useEffect(() => {
        fetchComandas();
    }, []);

    useEffect(() => {
        localStorage.setItem("hideComandaValues", hideValues.toString());
    }, [hideValues]);

    const fetchComandas = async () => {
        try {
            const response = await fetch("/api/comandas");
            const data = await response.json();
            setComandas(data);
        } catch (error) {
            console.error("Failed to fetch comandas", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateComanda = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!customerName.trim()) return;

        try {
            await fetch("/api/comandas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ customer: customerName }),
            });
            setCustomerName("");
            setShowNewComandaForm(false);
            fetchComandas();
        } catch (error) {
            console.error("Failed to create comanda", error);
        }
    };

    const handleCloseComanda = async (id: string) => {
        if (!confirm("Fechar esta comanda?")) return;

        try {
            await fetch(`/api/comandas/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "closed" }),
            });
            fetchComandas();
        } catch (error) {
            console.error("Failed to close comanda", error);
        }
    };

    return (
        <div className="min-h-screen p-6 md:p-12">
            <div className="mx-auto max-w-6xl space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Comandas Abertas</h1>
                        <p className="text-muted-foreground">Gerencie as comandas dos clientes.</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="ghost" onClick={() => setHideValues(!hideValues)}>
                            {hideValues ? "👁️ Mostrar Valores" : "🙈 Ocultar Valores"}
                        </Button>
                        <Link href="/">
                            <Button variant="ghost">← Voltar</Button>
                        </Link>
                        <Button onClick={() => setShowNewComandaForm(true)}>Nova Comanda</Button>
                    </div>
                </div>

                {showNewComandaForm && (
                    <Card className="p-6">
                        <form onSubmit={handleCreateComanda} className="space-y-4">
                            <Input
                                label="Nome do Cliente"
                                placeholder="Ex: Lucas"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                                required
                            />
                            <div className="flex justify-end gap-2">
                                <Button type="button" variant="ghost" onClick={() => setShowNewComandaForm(false)}>
                                    Cancelar
                                </Button>
                                <Button type="submit">Criar Comanda</Button>
                            </div>
                        </form>
                    </Card>
                )}

                {isLoading ? (
                    <p className="text-center text-muted-foreground">Carregando...</p>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {comandas.map((comanda) => (
                            <Card key={comanda.id} className="flex flex-col justify-between gap-4 p-6" hoverEffect>
                                <div>
                                    <h3 className="text-xl font-bold">{comanda.customer}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        {comanda.orders.length} pedido(s)
                                    </p>
                                    <p className="mt-2 text-2xl font-bold text-primary">
                                        {hideValues ? "R$ •••" : `R$ ${comanda.total.toFixed(2)}`}
                                    </p>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <Link href={`/pos/${comanda.id}`} className="w-full">
                                        <Button variant="outline" className="w-full">
                                            ➕ Adicionar Pedido
                                        </Button>
                                    </Link>
                                    <Link href={`/pos/comanda/${comanda.id}`} className="w-full">
                                        <Button variant="ghost" className="w-full">
                                            👁️ Ver Comanda
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="destructive"
                                        className="w-full"
                                        onClick={() => handleCloseComanda(comanda.id)}
                                    >
                                        ✅ Fechar
                                    </Button>
                                </div>
                            </Card>
                        ))}
                        {comandas.length === 0 && (
                            <div className="col-span-full text-center py-10 text-muted-foreground">
                                Nenhuma comanda aberta. Clique em "Nova Comanda" para começar.
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
