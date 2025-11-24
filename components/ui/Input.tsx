import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export function Input({
    className = "",
    label,
    error,
    id,
    ...props
}: InputProps) {
    const inputId = id || props.name;

    return (
        <div className="w-full space-y-2">
            {label && (
                <label
                    htmlFor={inputId}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                    {label}
                </label>
            )}
            <input
                id={inputId}
                className={`flex h-10 w-full rounded-md border border-white/10 bg-secondary/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all ${className}`}
                {...props}
            />
            {error && <p className="text-xs text-destructive">{error}</p>}
        </div>
    );
}
