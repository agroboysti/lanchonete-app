import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Novo Produto</h2>
                    <p className="text-muted-foreground">Adicione um item ao cardápio.</p>
                </div>
            </div>

            <ProductForm />
        </div>
    );
}
