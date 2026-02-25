import React from "react";
import { Chip } from "@heroui/react";

const statusToChip = (status) => {
  const s = (status || "").toLowerCase();
  if (s.includes("delivered")) return { color: "success", label: "Delivered", customClass: "" };
  if (s.includes("shipped") || s.includes("out for")) return { color: "primary", label: "In Transit", customClass: "" };
  if (s.includes("processing")) return { color: "warning", label: "Processing", customClass: "" };
  if (s.includes("canceled") || s.includes("refund")) return { color: "danger", label: "Canceled", customClass: "" };
  return { color: "default", label: status || "Unknown", customClass: "bg-[var(--color-border)]/40" };
};

export default function OrderStatusBadge({ status }) {
  const { color, label, customClass } = statusToChip(status);
  return (
    <Chip size="sm" color={color} variant="flat" className={`rounded-full ${customClass}`}>
      <span className="text-[var(--color-text)] text-xs">{label}</span>
    </Chip>
  );
}
