const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
    const products = [
        {
            name: "X-Bacon Premium",
            price: 25.9,
            category: "Lanches",
            description: "Pão brioche, burger artesanal 180g, queijo cheddar, bacon crocante e maionese da casa.",
            image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800&q=80",
        },
        {
            name: "Coca-Cola Lata",
            price: 6.0,
            category: "Bebidas",
            description: "Lata 350ml gelada.",
            image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&q=80",
        },
        {
            name: "Batata Frita Rústica",
            price: 18.0,
            category: "Acompanhamentos",
            description: "Batatas cortadas à mão com alecrim e páprica.",
            image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=800&q=80",
        },
    ];

    for (const product of products) {
        await prisma.product.create({
            data: product,
        });
    }

    console.log("Seeding finished.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
