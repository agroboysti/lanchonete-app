import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ComandaDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const comanda = await prisma.comanda.findUnique({
        where: { id },
        include: {
            orders: {
                include: {
                    items: true,
                },
                orderBy: {
                    createdAt: "desc",
                },
            },
        },
    });

    if (!comanda) {
        notFound();
    }

    return (
        <div className="min-h-screen p-6 md:p-12">
            <div className="mx-auto max-w-4xl space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Comanda: {comanda.customer}</h1>
                        <p className="text-muted-foreground">
                            {comanda.orders.length} pedido(s) • Total: R$ {comanda.total.toFixed(2)}
                        </p>
                    </div>
                    <Link href="/pos">
                        <Button variant="ghost">← Voltar</Button>
                    </Link>
                </div>

                {comanda.orders.length === 0 ? (
                    <Card className="p-10 text-center">
                        <p className="text-muted-foreground">Nenhum pedido ainda.</p>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {comanda.orders.map((order, index) => (
                            <Card key={order.id} className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="font-bold text-lg">
                                            Pedido #{comanda.orders.length - index}
                                        </h3>
                                        <p className="text-sm text-muted-foreground">
                                            {new Date(order.createdAt).toLocaleString("pt-BR")}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-muted-foreground">Status</p>
                                        <p className="font-bold capitalize">{order.status}</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    {order.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between border-b border-white/5 pb-2 last:border-0"
                                        >
                                            <div>
                                                <p className="font-medium">{item.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    R$ {item.price.toFixed(2)} x {item.quantity}
                                                </p>
                                            </div>
                                            <p className="font-bold">
                                                R$ {(item.price * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                                    <span className="font-bold">Subtotal:</span>
                                    <span className="text-xl font-bold text-primary">
                                        R$ {order.total.toFixed(2)}
                                    </span>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}

                <Card className="p-6 bg-secondary/20">
                    <div className="flex justify-between items-center">
                        <span className="text-xl font-bold">Total da Comanda:</span>
                        <span className="text-3xl font-bold text-primary">
                            R$ {comanda.total.toFixed(2)}
                        </span>
                    </div>
                </Card>

                <div className="flex gap-4">
                    <Link href={`/pos/${comanda.id}`} className="flex-1">
                        <Button className="w-full" size="lg">
                            ➕ Adicionar Novo Pedido
                        </Button>
                    </Link>
                    <Link href="/pos" className="flex-1">
                        <Button variant="outline" className="w-full" size="lg">
                            ← Voltar para Comandas
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
