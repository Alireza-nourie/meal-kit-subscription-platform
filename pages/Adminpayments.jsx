import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Adminpayments() {
    const rows = [
      { id: "pay_01", date: "2026-02-18", amount: 42.99, status: "Paid" },
      { id: "pay_02", date: "2026-02-19", amount: 58.49, status: "Paid" },
      { id: "pay_03", date: "2026-02-20", amount: 24.99, status: "Refunded" },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h2 className="text-[var(--color-text)] text-xl font-semibold">Payments</h2></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Payments table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">ID</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">AMOUNT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)] text-right">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((p) => (
      <TableRow key={p.id}>
      <TableCell className="text-[var(--color-text)]">{p.id}</TableCell>
      <TableCell className="text-[var(--color-text)]">{p.date}</TableCell>
      <TableCell className="text-[var(--color-text)]">${p.amount.toFixed(2)}</TableCell>
      <TableCell className="text-[var(--color-text)]"><Chip size="sm" className={`rounded-full ${p.status === 'Paid' ? 'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]' : 'bg-[var(--color-accent)]/20 text-[var(--color-accent)]'}`}>{p.status}</Chip></TableCell>
      <TableCell className="text-right">
      <Button size="sm" className="rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Refund</Button>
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
