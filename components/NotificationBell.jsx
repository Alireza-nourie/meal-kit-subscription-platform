
        import React from "react";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button } from "@heroui/react";
import { BellIcon } from "@heroicons/react/24/outline";
        export default function NotificationBell({ items }) {
        return (
            <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </DropdownTrigger>
    <DropdownMenu
    aria-label="Notifications"
    classNames={{
    base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[260px]",
    item: "text-[var(--color-text)] data-[hover=true]:bg-[var(--color-primary)]/10"
    }}
    >
    {(items?.length ? items : [{ id: "0", text: "No new notifications" }]).map((n) => (
    <DropdownItem key={n.id} className="text-[var(--color-text)]">{n.text}</DropdownItem>
    ))}
    </DropdownMenu>
    </Dropdown>
        );
        }
