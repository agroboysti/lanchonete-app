"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function ReportFilters() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [startDate, setStartDate] = useState(searchParams.get("startDate") || "");
    const [endDate, setEndDate] = useState(searchParams.get("endDate") || "");
    const [search, setSearch] = useState(searchParams.get("search") || "");

    const handleFilter = () => {
        const params = new URLSearchParams();
        if (startDate) params.set("startDate", startDate);
        if (endDate) params.set("endDate", endDate);
        if (search) params.set("search", search);

        router.push(`/admin/reports?${params.toString()}`);
    };

    const handleClear = () => {
        setStartDate("");
        setEndDate("");
        setSearch("");
        router.push("/admin/reports");
    };

    const hasActiveFilters = startDate || endDate || search;

    return (
        <div className="bg-secondary/20 p-4 rounded-lg border border-white/10 space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
                <Input
                    type="date"
                    label="Data Inicial"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                />
                <Input
                    type="date"
                    label="Data Final"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                />
                <Input
                    label="Buscar (Cliente/Produto)"
                    placeholder="Nome..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <div className="flex items-center justify-between">
                {hasActiveFilters && (
                    <p className="text-sm text-primary">
                        ✓ Filtros ativos
                    </p>
                )}
                <div className="flex gap-2 ml-auto">
                    <Button variant="ghost" onClick={handleClear}>
                        Limpar
                    </Button>
                    <Button onClick={handleFilter}>Filtrar Relatório</Button>
                </div>
            </div>
        </div>
    );
}
