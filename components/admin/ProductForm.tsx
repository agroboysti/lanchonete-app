"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

interface ProductFormProps {
    initialData?: {
        id?: string;
        name: string;
        price: number;
        category: string;
        description: string;
        image: string | null;
    };
    isEditing?: boolean;
}

export default function ProductForm({ initialData, isEditing = false }: ProductFormProps) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        price: initialData?.price?.toString() || "",
        category: initialData?.category || "",
        description: initialData?.description || "",
        image: initialData?.image || "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const url = isEditing ? `/api/products/${initialData?.id}` : "/api/products";
            const method = isEditing ? "PUT" : "POST";

            await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    price: parseFloat(formData.price),
                }),
            });
            router.push("/admin");
            router.refresh();
        } catch (error) {
            console.error("Failed to save product", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                        label="Nome do Produto"
                        placeholder="Ex: X-Bacon"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <Input
                        label="Preço (R$)"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        required
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                        label="Categoria"
                        placeholder="Ex: Lanches"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                    />
                    <Input
                        label="URL da Imagem"
                        placeholder="https://..."
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none">Descrição</label>
                    <textarea
                        className="flex min-h-[100px] w-full rounded-md border border-white/10 bg-secondary/50 px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Descreva o produto..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        required
                    />
                </div>

                <div className="flex justify-end gap-4">
                    <Link href="/admin">
                        <Button type="button" variant="ghost">
                            Cancelar
                        </Button>
                    </Link>
                    <Button type="submit" isLoading={isLoading}>
                        {isEditing ? "Salvar Alterações" : "Criar Produto"}
                    </Button>
                </div>
            </form>
        </Card>
    );
}
