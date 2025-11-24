import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/50 via-background to-background">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Shanksbar
        </h1>
        <p className="text-xl text-muted-foreground">Sistema Premium de Gestão</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 max-w-5xl w-full">
        <Link href="/admin" className="group">
          <Card className="h-full flex flex-col items-center justify-center p-10 text-center gap-4 transition-all group-hover:border-primary/50" hoverEffect>
            <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl">
              🛠️
            </div>
            <h2 className="text-2xl font-bold">Administrador</h2>
            <p className="text-muted-foreground">
              Gerencie produtos, preços e cardápio.
            </p>
            <Button className="w-full mt-4" variant="outline">
              Acessar Painel
            </Button>
          </Card>
        </Link>

        <Link href="/pos" className="group">
          <Card className="h-full flex flex-col items-center justify-center p-10 text-center gap-4 transition-all group-hover:border-primary/50" hoverEffect>
            <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl">
              🛒
            </div>
            <h2 className="text-2xl font-bold">Caixa / Atendente</h2>
            <p className="text-muted-foreground">
              Realize pedidos e feche contas.
            </p>
            <Button className="w-full mt-4" variant="primary">
              Abrir Caixa
            </Button>
          </Card>
        </Link>

        <Link href="/kitchen" className="group">
          <Card className="h-full flex flex-col items-center justify-center p-10 text-center gap-4 transition-all group-hover:border-primary/50" hoverEffect>
            <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl">
              👨‍🍳
            </div>
            <h2 className="text-2xl font-bold">Cozinha</h2>
            <p className="text-muted-foreground">
              Visualize e gerencie a fila de pedidos.
            </p>
            <Button className="w-full mt-4" variant="secondary">
              Ver Pedidos
            </Button>
          </Card>
        </Link>
      </div>
    </main>
  );
}
