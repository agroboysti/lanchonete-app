import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    hoverEffect?: boolean;
}

export function Card({
    className = "",
    hoverEffect = false,
    children,
    ...props
}: CardProps) {
    return (
        <div
            className={`glass rounded-xl p-6 text-card-foreground shadow-xl transition-all duration-300 ${hoverEffect ? "glass-hover hover:-translate-y-1 hover:shadow-2xl" : ""
                } ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}
