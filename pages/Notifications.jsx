import React from "react";
import { Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";

export default function Notifications() {
    const [items, setItems] = React.useState([
      { id: 1, tag: "Order", text: "Order #1026 has shipped" },
      { id: 2, tag: "Promo", text: "20% off new vegan kits this week" },
    ]);
    const markRead = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <h2 className="text-[var(--color-text)] text-xl font-semibold">Notifications</h2>
      <Button size="sm" className="rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]" onPress={() => setItems([])}>Clear all</Button>
      </CardHeader>
      <CardBody className="p-0 divide-y divide-[var(--color-border)]/60">
      {items.length === 0 ? (
      <div className="p-6 text-center text-[var(--color-text)] opacity-80">You're all caught up!</div>
      ) : (
      items.map((n) => (
      <div key={n.id} className="p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{n.tag}</Chip>
      <span className="text-[var(--color-text)]">{n.text}</span>
      </div>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => markRead(n.id)}>Mark read</Button>
      </div>
      ))
      )}
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
