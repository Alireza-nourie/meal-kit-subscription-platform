import React from "react";
import { Card, CardBody, CardHeader, Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Admindashboard() {
    const alerts = [
      { text: "High refund rate detected in last 24h", level: "Warning" },
      { text: "Payment gateway maintenance scheduled", level: "Info" },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Platform overview</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Overview stats" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">METRIC</TableColumn>
      <TableColumn className="text-[var(--color-text)]">VALUE</TableColumn>
      </TableHeader>
      <TableBody>
      <TableRow key="users"><TableCell className="text-[var(--color-text)]">Active users</TableCell><TableCell className="text-[var(--color-text)]">12,384</TableCell></TableRow>
      <TableRow key="orders"><TableCell className="text-[var(--color-text)]">Orders (30d)</TableCell><TableCell className="text-[var(--color-text)]">4,110</TableCell></TableRow>
      <TableRow key="revenue"><TableCell className="text-[var(--color-text)]">Revenue (30d)</TableCell><TableCell className="text-[var(--color-text)]">$182,400</TableCell></TableRow>
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Alerts</h3></CardHeader>
      <CardBody className="p-4 space-y-3">
      {alerts.map((a, i) => (
      <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/40">
      <span className="text-[var(--color-text)] text-sm">{a.text}</span>
      <Chip size="sm" className="rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]">{a.level}</Chip>
      </div>
      ))}
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
