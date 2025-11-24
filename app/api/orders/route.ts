import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const orders = await prisma.order.findMany({
            include: {
                items: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
        return NextResponse.json(orders);
    } catch (error) {
        return NextResponse.json({ error: "Error fetching orders" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { customer, items, comandaId } = body;

        // Calculate total
        const total = items.reduce((acc: number, item: any) => {
            return acc + item.price * item.quantity;
        }, 0);

        // Create Order
        const newOrder = await prisma.order.create({
            data: {
                customer,
                total,
                status: "pending",
                comandaId: comandaId || null,
                items: {
                    create: items.map((item: any) => ({
                        productId: item.id,
                        name: item.name,
                        price: item.price,
                        quantity: item.quantity,
                    })),
                },
            },
            include: {
                items: true,
            },
        });

        // If linked to a Comanda, update its total
        if (comandaId) {
            await prisma.comanda.update({
                where: { id: comandaId },
                data: {
                    total: {
                        increment: total,
                    },
                },
            });
        }

        return NextResponse.json(newOrder, { status: 201 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Error creating order" }, { status: 500 });
    }
}
