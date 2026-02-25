
        import React, { useState } from "react";
import { Select, SelectItem, Chip, Button } from "@heroui/react";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";
        export default function FilterBar({}) {
  const [cuisine, setCuisine] = useState("");
  const [diet, setDiet] = useState("");
  const [time, setTime] = useState("");

  const cuisineOptions = [
  { key: "all", label: "All" },
  { key: "italian", label: "Italian" },
  { key: "mexican", label: "Mexican" },
  { key: "indian", label: "Indian" },
  { key: "thai", label: "Thai" },
  ];
  const dietOptions = [
  { key: "any", label: "Any" },
  { key: "vegan", label: "Vegan" },
  { key: "vegetarian", label: "Vegetarian" },
  { key: "keto", label: "Keto" },
  { key: "paleo", label: "Paleo" },
  ];
  const timeOptions = [
  { key: "15", label: "Up to 15 min" },
  { key: "30", label: "Up to 30 min" },
  { key: "45", label: "Up to 45 min" },
  { key: "60", label: "Up to 60 min" },
  ];

  const activeFilters = [
  cuisine && `Cuisine: ${cuisine}`,
  diet && `Diet: ${diet}`,
  time && `Time: ${time} min`,
  ].filter(Boolean);

  const handleClear = () => {
  setCuisine("");
  setDiet("");
  setTime("");
  };

  const handleApply = () => {
  // Hook into onFilter if provided via props in integration layer
  };
        return (
            <div className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-4 flex flex-col md:flex-row items-center gap-3">
    <div className="flex items-center gap-2 w-full md:w-auto">
    <AdjustmentsHorizontalIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] font-medium text-sm">Filters</span>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
    <Select label="Cuisine" selectedKeys={cuisine ? [cuisine] : []} onSelectionChange={(keys) => setCuisine(Array.from(keys)[0] || "")} classNames={{ trigger: "h-11 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
    {cuisineOptions.map((c) => (<SelectItem key={c.key} className="text-[var(--color-text)]">{c.label}</SelectItem>))}
    </Select>
    <Select label="Diet" selectedKeys={diet ? [diet] : []} onSelectionChange={(keys) => setDiet(Array.from(keys)[0] || "")} classNames={{ trigger: "h-11 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
    {dietOptions.map((d) => (<SelectItem key={d.key} className="text-[var(--color-text)]">{d.label}</SelectItem>))}
    </Select>
    <Select label="Time" selectedKeys={time ? [time] : []} onSelectionChange={(keys) => setTime(Array.from(keys)[0] || "")} classNames={{ trigger: "h-11 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
    {timeOptions.map((t) => (<SelectItem key={t.key} className="text-[var(--color-text)]">{t.label}</SelectItem>))}
    </Select>
    </div>
    <div className="flex items-center gap-2 w-full md:w-auto md:ml-auto">
    {activeFilters.length > 0 && (
    <div className="flex flex-wrap gap-2">
    {activeFilters.map((f, i) => (
    <Chip key={i} size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{f}</Chip>
    ))}
    </div>
    )}
    <Button size="sm" onPress={handleClear} className="rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface)]">Clear</Button>
    <Button size="sm" onPress={handleApply} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90">Apply</Button>
    </div>
    </div>
        );
        }
