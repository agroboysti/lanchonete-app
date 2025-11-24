import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";
import ReportFilters from "@/components/admin/ReportFilters";

export const dynamic = "force-dynamic";

export default async function AdminReportsPage({
    searchParams,
}: {
    searchParams: Promise<{ startDate?: string; endDate?: string; search?: string }>;
}) {
    const { startDate, endDate, search } = await searchParams;

    // Build Where Clause
    const where: any = {
        status: { not: "cancelled" },
    };

    if (startDate) {
        where.createdAt = { ...where.createdAt, gte: new Date(`${startDate}T00:00:00`) };
    }

    if (endDate) {
        where.createdAt = { ...where.createdAt, lte: new Date(`${endDate}T23:59:59`) };
    }

    if (search) {
        where.OR = [
            { customer: { contains: search } },
            {
                items: {
                    some: {
                        name: { contains: search },
                    },
                },
            },
        ];
    }

    const orders = await prisma.order.findMany({
        where,
        include: {
            items: true,
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    // Calculate Metrics
    const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0);
    const totalOrders = orders.length;
    const averageTicket = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Calculate Top Selling Products
    const productSales: Record<string, { name: string; quantity: number; revenue: number }> = {};

    orders.forEach((order) => {
        order.items.forEach((item) => {
            if (!productSales[item.productId]) {
                productSales[item.productId] = {
                    name: item.name,
                    quantity: 0,
                    revenue: 0,
                };
            }
            productSales[item.productId].quantity += item.quantity;
            productSales[item.productId].revenue += item.quantity * item.price;
        });
    });

    const topProducts = Object.values(productSales)
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Relatórios</h2>
                <p className="text-muted-foreground">Visão geral do desempenho do Shanksbar.</p>
            </div>

            <ReportFilters />

            {/* Key Metrics */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground">Faturamento Total</h3>
                    <p className="text-2xl font-bold text-primary mt-2">
                        R$ {totalRevenue.toFixed(2)}
                    </p>
                </Card>
                <Card className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground">Total de Pedidos</h3>
                    <p className="text-2xl font-bold mt-2">{totalOrders}</p>
                </Card>
                <Card className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground">Ticket Médio</h3>
                    <p className="text-2xl font-bold mt-2">R$ {averageTicket.toFixed(2)}</p>
                </Card>
            </div>

            {/* Top Products */}
            <div className="grid gap-4 md:grid-cols-2">
                <Card className="p-6">
                    <h3 className="text-lg font-bold mb-4">Produtos Mais Vendidos</h3>
                    <div className="space-y-4">
                        {topProducts.map((product, index) => (
                            <div key={index} className="flex items-center justify-between border-b border-white/5 pb-2 last:border-0">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-xs font-bold">
                                        {index + 1}
                                    </span>
                                    <span className="font-medium">{product.name}</span>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold">{product.quantity} un.</p>
                                    <p className="text-xs text-muted-foreground">R$ {product.revenue.toFixed(2)}</p>
                                </div>
                            </div>
                        ))}
                        {topProducts.length === 0 && (
                            <p className="text-muted-foreground text-sm">Nenhum dado disponível.</p>
                        )}
                    </div>
                </Card>
            </div>

            {/* Order History */}
            <div>
                <h3 className="text-2xl font-bold mb-4">Histórico de Pedidos</h3>
                <div className="space-y-4">
                    {orders.length === 0 ? (
                        <Card className="p-10 text-center">
                            <p className="text-muted-foreground">Nenhum pedido encontrado.</p>
                        </Card>
                    ) : (
                        orders.map((order) => (
                            <Card key={order.id} className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h4 className="font-bold text-lg">{order.customer}</h4>
                                        <p className="text-sm text-muted-foreground">
                                            {new Date(order.createdAt).toLocaleString("pt-BR", {
                                                day: "2-digit",
                                                month: "2-digit",
                                                year: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            })}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-muted-foreground">Status</p>
                                        <p className="font-bold capitalize">{order.status}</p>
                                    </div>
                                </div>

                                <div className="space-y-2 mb-4">
                                    {order.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between text-sm border-b border-white/5 pb-2 last:border-0"
                                        >
                                            <div>
                                                <p className="font-medium">{item.name}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {item.quantity}x R$ {item.price.toFixed(2)}
                                                </p>
                                            </div>
                                            <p className="font-bold">R$ {(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex justify-between items-center pt-2 border-t border-white/10">
                                    <span className="font-bold">Total:</span>
                                    <span className="text-xl font-bold text-primary">R$ {order.total.toFixed(2)}</span>
                                </div>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
