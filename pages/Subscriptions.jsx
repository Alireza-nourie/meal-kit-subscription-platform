import React from "react";
import { Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";

export default function Subscriptions() {
    const subs = [
      { id: 1, name: "Weekly Chef's Choice", plan: "Standard", interval: 1, active: true },
      { id: 2, name: "Vegan Delight", plan: "Family", interval: 2, active: false },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h2 className="text-[var(--color-text)] text-xl font-semibold">My Subscriptions</h2></CardHeader>
      <CardBody className="p-0 divide-y divide-[var(--color-border)]/60">
      {subs.map((s) => (
      <div key={s.id} className="p-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{s.plan}</Chip>
      <span className="text-[var(--color-text)]">{s.name}</span>
      <span className="text-[var(--color-text)] text-sm opacity-70">Every {s.interval} weeks</span>
      </div>
      <div className="flex items-center gap-2">
      {s.active ? (
      <>
      <Button size="sm" className="rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]" onPress={() => {}}>Pause</Button>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => {}}>Change</Button>
      </>
      ) : (
      <Button size="sm" className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)]" onPress={() => {}}>Resume</Button>
      )}
      <Button size="sm" className="rounded-full bg-[var(--color-accent)] text-[var(--color-text)]" onPress={() => {}}>Cancel</Button>
      </div>
      </div>
      ))}
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
