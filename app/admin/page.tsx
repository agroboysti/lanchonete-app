import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import ProductActions from "@/components/admin/ProductActions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
    const products = await prisma.product.findMany();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Cardápio Shanksbar</h2>
                    <p className="text-muted-foreground">Gerencie os produtos do cardápio.</p>
                </div>
                <Link href="/admin/new">
                    <Button>Novo Produto</Button>
                </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                    <Card key={product.id} className="flex flex-col justify-between gap-4" hoverEffect>
                        <div className="space-y-2">
                            <div className="aspect-video w-full overflow-hidden rounded-lg bg-secondary/50">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={product.image || "https://placehold.co/600x400/1a1a1a/ffffff?text=No+Image"}
                                    alt={product.name}
                                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                />
                            </div>
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="font-semibold">{product.name}</h3>
                                    <p className="text-sm text-muted-foreground">{product.category}</p>
                                </div>
                                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-sm font-medium text-primary">
                                    R$ {product.price.toFixed(2)}
                                </span>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                                {product.description}
                            </p>
                        </div>
                        <ProductActions productId={product.id} />
                    </Card>
                ))}
            </div>
        </div>
    );
}
