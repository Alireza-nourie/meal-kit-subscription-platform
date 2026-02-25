
        import React, { useState } from "react";
import { Input, Button } from "@heroui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
        export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");
        return (
            <div className="flex items-center gap-2">
    <Input
    aria-label="Search"
    placeholder="Search..."
    value={value}
    onValueChange={setValue}
    labelPlacement="outside"
    classNames={{
    base: "min-w-[200px]",
    inputWrapper: "backdrop-blur-sm bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-xl focus-within:border-[var(--color-primary)]",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
    label: "text-[var(--color-text)]"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)] pointer-events-none" />}
    />
    <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90" onPress={() => onSearch?.(value)}>Search</Button>
    </div>
        );
        }
