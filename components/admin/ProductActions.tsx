"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function ProductActions({ productId }: { productId: string }) {
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (!confirm("Tem certeza que deseja excluir este produto?")) return;

        setIsDeleting(true);
        try {
            const response = await fetch(`/api/products/${productId}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Erro ao excluir produto");
            }

            alert("Produto excluído com sucesso!");
            router.refresh();
        } catch (error) {
            console.error("Failed to delete product", error);
            alert(error instanceof Error ? error.message : "Erro ao excluir produto");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="flex gap-2">
            <Link href={`/admin/edit/${productId}`} className="w-full">
                <Button variant="outline" size="sm" className="w-full" disabled={isDeleting}>
                    Editar
                </Button>
            </Link>
            <Button
                variant="destructive"
                size="sm"
                className="w-full"
                onClick={handleDelete}
                isLoading={isDeleting}
            >
                Excluir
            </Button>
        </div>
    );
}
