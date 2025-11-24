import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const comandas = await prisma.comanda.findMany({
            where: {
                status: "open",
            },
            orderBy: {
                createdAt: "desc",
            },
            include: {
                orders: {
                    include: {
                        items: true
                    }
                }
            }
        });
        return NextResponse.json(comandas);
    } catch (error) {
        return NextResponse.json({ error: "Error fetching comandas" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { customer } = body;

        const newComanda = await prisma.comanda.create({
            data: {
                customer,
                status: "open",
            },
        });

        return NextResponse.json(newComanda, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Error creating comanda" }, { status: 500 });
    }
}
