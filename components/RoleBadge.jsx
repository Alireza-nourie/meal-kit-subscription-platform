import React from "react";
import { Chip } from "@heroui/react";

const roleStyles = (role) => {
  const r = (role || "").toLowerCase();
  if (r === "admin") return "rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]";
  if (r === "chef") return "rounded-full bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]";
  return "rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)]";
};

export default function RoleBadge({ role }) {
  const cls = roleStyles(role);
  const roleLabel = role ? role.charAt(0).toUpperCase() + role.slice(1) : "User";
  return (
    <Chip size="sm" variant="flat" className={cls}>
      <span className="text-[var(--color-text)] text-xs">{roleLabel}</span>
    </Chip>
  );
}
