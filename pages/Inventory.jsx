import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Input, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Inventory() {
    const items = [
      { id: 1, name: "Tomatoes" },
      { id: 2, name: "Chicken Breast" },
      { id: 3, name: "Basil" },
    ];
    const [stocks, setStocks] = React.useState([120, 60, 200]);
    const [pending, setPending] = React.useState(["", "", ""]);
    const apply = (idx) => {
      const delta = parseInt(pending[idx] || "0", 10);
      if (Number.isNaN(delta)) return;
      setStocks((prev) => prev.map((s, i) => (i === idx ? Math.max(0, s + delta) : s)));
      setPending((prev) => prev.map((p, i) => (i === idx ? "" : p)));
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h2 className="text-[var(--color-text)] text-xl font-semibold">Inventory</h2></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Inventory table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">ITEM</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STOCK</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ADJUST</TableColumn>
      <TableColumn className="text-[var(--color-text)] text-right">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {items.map((it, idx) => (
      <TableRow key={it.id}>
      <TableCell className="text-[var(--color-text)]">{it.name}</TableCell>
      <TableCell className="text-[var(--color-text)]">{stocks[idx]}</TableCell>
      <TableCell>
      <Input value={pending[idx]} onValueChange={(v) => setPending((prev) => prev.map((p, i) => i === idx ? v : p))} classNames={{ inputWrapper: "h-10 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]" }} />
      </TableCell>
      <TableCell className="text-right">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => apply(idx)}>Apply</Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
