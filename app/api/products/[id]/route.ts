import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { name, price, category, description, image } = body;

        const updatedProduct = await prisma.product.update({
            where: { id },
            data: {
                name,
                price,
                category,
                description,
                image,
            },
        });

        return NextResponse.json(updatedProduct);
    } catch (error) {
        return NextResponse.json({ error: "Error updating product" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        console.log('Attempting to delete product with ID:', id);

        // Check if product is used in any orders
        const orderItemsCount = await prisma.orderItem.count({
            where: { productId: id }
        });

        if (orderItemsCount > 0) {
            return NextResponse.json(
                { error: `Não é possível excluir este produto. Ele está sendo usado em ${orderItemsCount} pedido(s).` },
                { status: 400 }
            );
        }

        await prisma.product.delete({
            where: { id },
        });

        console.log('Product deleted successfully:', id);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting product:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Error deleting product" },
            { status: 500 }
        );
    }
}
