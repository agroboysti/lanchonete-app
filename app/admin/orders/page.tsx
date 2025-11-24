import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
    const orders = await prisma.order.findMany({
        include: {
            items: true,
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case "pending":
                return "text-yellow-500";
            case "preparing":
                return "text-blue-500";
            case "ready":
                return "text-green-500";
            case "delivered":
                return "text-muted-foreground";
            default:
                return "text-muted-foreground";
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
            case "delivered":
                return "Entregue";
            default:
                return status;
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Histórico de Pedidos</h2>
                <p className="text-muted-foreground">Visualize todos os pedidos realizados.</p>
            </div>

            <div className="space-y-4">
                {orders.map((order) => (
                    <Card key={order.id} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="font-bold text-lg">#{order.id.substring(0, 4)}</span>
                                <span className={`text-sm font-medium ${getStatusColor(order.status)}`}>
                                    {getStatusLabel(order.status)}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    {new Date(order.createdAt).toLocaleString("pt-BR")}
                                </span>
                            </div>
                            <p className="font-medium">{order.customer}</p>
                            <p className="text-sm text-muted-foreground">
                                {order.items.map((item) => `${item.quantity}x ${item.name}`).join(", ")}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-lg font-bold text-primary">R$ {order.total.toFixed(2)}</p>
                        </div>
                    </Card>
                ))}

                {orders.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground">
                        Nenhum pedido encontrado.
                    </div>
                )}
            </div>
        </div>
    );
}
