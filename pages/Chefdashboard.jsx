import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Progress, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Chefdashboard() {
    const rows = [
      { id: 3012, customer: "Alex Johnson", status: "Preparing" },
      { id: 3013, customer: "Jamie Lee", status: "Out for delivery" },
      { id: 3014, customer: "Chris Kim", status: "Delivered" },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] lg:col-span-1">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">KPIs</h3></CardHeader>
      <CardBody className="p-4 space-y-4">
      <div>
      <div className="flex justify-between text-sm"><span className="text-[var(--color-text)] opacity-80">Orders this week</span><span className="text-[var(--color-text)] font-semibold">128</span></div>
      <Progress value={70} className="mt-2" classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
      </div>
      <div>
      <div className="flex justify-between text-sm"><span className="text-[var(--color-text)] opacity-80">On-time delivery</span><span className="text-[var(--color-text)] font-semibold">95%</span></div>
      <Progress value={95} className="mt-2" classNames={{ indicator: "bg-[var(--color-secondary)]", track: "bg-[var(--color-border)]" }} />
      </div>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] lg:col-span-2">
      <CardHeader className="p-4 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] font-semibold">Recent activity</h3>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">View all</Button>
      </CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Recent orders" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">ORDER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">CUSTOMER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)] text-right">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r) => (
      <TableRow key={r.id}>
      <TableCell className="text-[var(--color-text)]">#{r.id}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.customer}</TableCell>
      <TableCell className="text-[var(--color-text)]"><Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{r.status}</Chip></TableCell>
      <TableCell className="text-right"><Button size="sm" className="rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Manage</Button></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
