import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Pagination, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Orders() {
    const [page, setPage] = React.useState(1);
    const total = 5;
    const orders = [
      { id: 1024, date: "2026-02-10", total: 42.99, status: "Processing" },
      { id: 1025, date: "2026-02-21", total: 58.49, status: "Shipped" },
      { id: 1026, date: "2026-02-24", total: 24.99, status: "Delivered" },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <h2 className="text-[var(--color-text)] text-xl font-semibold">My Orders</h2>
      <span className="text-[var(--color-text)] text-sm opacity-80">Page {page} of {total}</span>
      </CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Orders table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">ORDER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TOTAL</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)] text-right">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {orders.map((o) => (
      <TableRow key={o.id}>
      <TableCell className="text-[var(--color-text)]">#{o.id}</TableCell>
      <TableCell className="text-[var(--color-text)]">{o.date}</TableCell>
      <TableCell className="text-[var(--color-text)]">${o.total.toFixed(2)}</TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{o.status}</Chip>
      </TableCell>
      <TableCell className="text-right">
      <Link to={`/orders/${o.id}`}>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">View</Button>
      </Link>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <div className="flex justify-center py-3">
      <Pagination page={page} total={total} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
