
        import React from "react";
import { Pagination } from "@heroui/react";
        export default function PaginationControl({ page = 1, total = 10, onPaginate }) {
        return (
            <div className="flex justify-center py-2">
    <Pagination
    page={page}
    total={total}
    onChange={(p) => onPaginate?.(p)}
    className="text-[var(--color-text)]"
    classNames={{
    item: "text-[var(--color-text)]",
    cursor: "bg-[var(--color-primary)] text-[var(--color-text)]",
    wrapper: "rounded-xl"
    }}
    />
    </div>
        );
        }
