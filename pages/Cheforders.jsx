import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Cheforders() {
    const rows = [
      { id: 4001, customer: "Alex Johnson" },
      { id: 4002, customer: "Jamie Lee" },
      { id: 4003, customer: "Chris Kim" },
    ];
    const statusOptions = ["Preparing", "Out for delivery", "Delivered"];
    const [statuses, setStatuses] = React.useState(["Preparing", "Out for delivery", "Delivered"]);
    const updateStatus = (idx, v) => {
      setStatuses((prev) => prev.map((s, i) => (i === idx ? v : s)));
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h2 className="text-[var(--color-text)] text-xl font-semibold">Orders</h2></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Chef orders" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">ORDER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">CUSTOMER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)] text-right">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r, idx) => (
      <TableRow key={r.id}>
      <TableCell className="text-[var(--color-text)]">#{r.id}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.customer}</TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Select selectedKeys={[statuses[idx]]} onSelectionChange={(keys) => updateStatus(idx, Array.from(keys)[0])} classNames={{ trigger: "h-10 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      {statusOptions.map((s) => (<SelectItem key={s}>{s}</SelectItem>))}
      </Select>
      </TableCell>
      <TableCell className="text-right"><Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Update</Button></TableCell>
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
