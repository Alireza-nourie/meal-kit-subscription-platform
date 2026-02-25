
        import React from "react";
import { Card, CardHeader, CardBody, Button } from "@heroui/react";
        export default function EmptyState({ title, subtitle, actionText, onAction }) {
        return (
            <Card className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-4 text-center">
    <CardHeader className="flex justify-center">
    <h3 className="text-[var(--color-text)] font-semibold text-lg">{title || "Nothing here yet"}</h3>
    </CardHeader>
    <CardBody className="space-y-3">
    <p className="text-[var(--color-text)] text-sm opacity-80">{subtitle || "Try adjusting filters or create a new item."}</p>
    {actionText && (
    <div className="pt-2">
    <Button onPress={onAction} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90">{actionText}</Button>
    </div>
    )}
    </CardBody>
    </Card>
        );
        }
