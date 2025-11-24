'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        setIsLoggingOut(true);
        try {
            await fetch('/api/auth/logout', {
                method: 'POST',
            });
            router.push('/admin/login');
            router.refresh();
        } catch (error) {
            console.error('Logout error:', error);
            setIsLoggingOut(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col md:flex-row">
            <aside className="w-full border-b border-white/10 bg-secondary/20 p-6 backdrop-blur-md md:w-64 md:border-r md:border-b-0">
                <div className="mb-8 flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-primary"></div>
                    <h1 className="text-xl font-bold tracking-tight">Admin</h1>
                </div>
                <nav className="space-y-2">
                    <Link href="/admin">
                        <Button variant="ghost" className="w-full justify-start">
                            Cardápio
                        </Button>
                    </Link>
                    <Link href="/admin/orders">
                        <Button variant="ghost" className="w-full justify-start">
                            Pedidos
                        </Button>
                    </Link>
                    <Link href="/admin/reports">
                        <Button variant="ghost" className="w-full justify-start">
                            Relatórios
                        </Button>
                    </Link>
                    <div className="my-4 border-t border-white/10"></div>
                    <Link href="/pos">
                        <Button variant="ghost" className="w-full justify-start text-muted-foreground">
                            Ir para Caixa
                        </Button>
                    </Link>
                    <Link href="/kitchen">
                        <Button variant="ghost" className="w-full justify-start text-muted-foreground">
                            Ir para Cozinha
                        </Button>
                    </Link>
                    <div className="my-4 border-t border-white/10"></div>
                    <Button
                        variant="ghost"
                        className="w-full justify-start text-red-400 hover:bg-red-500/10 hover:text-red-300"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                    >
                        {isLoggingOut ? 'Saindo...' : '🔒 Sair'}
                    </Button>
                    <Link href="/">
                        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-primary">
                            ← Voltar ao Início
                        </Button>
                    </Link>
                </nav>
            </aside>
            <main className="flex-1 p-6 md:p-12 overflow-y-auto">
                <div className="mx-auto max-w-5xl">{children}</div>
            </main>
        </div>
    );
}
