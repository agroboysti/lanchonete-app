import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const comanda = await prisma.comanda.findUnique({
            where: { id },
            include: {
                orders: {
                    include: {
                        items: true,
                    },
                    orderBy: {
                        createdAt: 'desc'
                    }
                },
            },
        });

        if (!comanda) {
            return NextResponse.json({ error: "Comanda not found" }, { status: 404 });
        }

        return NextResponse.json(comanda);
    } catch (error) {
        return NextResponse.json({ error: "Error fetching comanda" }, { status: 500 });
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { status } = body;

        const updatedComanda = await prisma.comanda.update({
            where: { id },
            data: {
                status,
            },
        });

        return NextResponse.json(updatedComanda);
    } catch (error) {
        return NextResponse.json({ error: "Error updating comanda" }, { status: 500 });
    }
}
