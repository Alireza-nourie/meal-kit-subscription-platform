
        import React from "react";
import { Card, CardHeader, CardBody, CardFooter, Button, Chip, Badge, Image } from "@heroui/react";
import { StarIcon } from "@heroicons/react/24/outline";
        export default function MealKitCard({ kit, imageUrl, onAddToCart, onSubscribe, onClick }) {
        return (
            <Card className="rounded-2xl bg-[var(--color-surface)]/80 border border-[var(--color-border)] hover:shadow-[var(--color-primary)]/20 shadow-primary transition-all duration-200 hover:-translate-y-0.5">
    <CardHeader className="p-4 flex items-start justify-between gap-3">
    <div className="flex items-center gap-2">
    <h3 className="text-[var(--color-text)] text-base font-semibold">{kit?.title || "Meal Kit"}</h3>
    {kit?.isPopular ? (
    <Chip size="sm" className="bg-[var(--color-accent)]/20 text-[var(--color-accent)] rounded-full">Popular</Chip>
    ) : null}
    </div>
    <div className="relative">
    <Badge content={kit?.rating ? kit.rating.toFixed(1) : "4.7"} color="warning">
    <div className="w-8 h-8 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-center">
    <StarIcon className="w-4 h-4 text-[var(--color-accent)]" />
    </div>
    </Badge>
    </div>
    </CardHeader>
    <CardBody className="px-4 pb-0">
    <Image removeWrapper src={kit?.image || imageUrl} alt={kit?.title || "Meal kit"} className="w-full h-44 object-cover rounded-xl" />
    <p className="text-[var(--color-text)] text-sm opacity-90 mt-3 line-clamp-2">{kit?.description || "Chef-crafted flavors with fresh ingredients delivered to your door."}</p>
    <div className="flex flex-wrap gap-2 mt-3">
    {(kit?.tags || ["Balanced", "Fresh"]).map((t, idx) => (
    <Chip key={idx} size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{t}</Chip>
    ))}
    </div>
    </CardBody>
    <CardFooter className="p-4 flex items-center justify-between">
    <div className="flex items-baseline gap-2">
    <span className="text-[var(--color-text)] text-sm opacity-80">From</span>
    <span className="text-[var(--color-text)] font-semibold">${kit?.price || 24.99}</span>
    </div>
    <div className="flex items-center gap-2">
    <Button size="sm" onPress={onClick} className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)] hover:opacity-90">View</Button>
    <Button size="sm" onPress={onAddToCart} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90">Add</Button>
    </div>
    </CardFooter>
    </Card>
        );
        }
