import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Chefkits() {
    const kits = [
      { id: 1, title: "Spicy Ramen Bowl", cuisine: "Japanese", price: 22.5, status: "Active" },
      { id: 2, title: "Mediterranean Salad", cuisine: "Mediterranean", price: 18.0, status: "Draft" },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <h2 className="text-[var(--color-text)] text-xl font-semibold">My Kits</h2>
      <Link to="/chef/kits/new"><Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">New kit</Button></Link>
      </CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Kits table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TITLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">CUISINE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">PRICE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)] text-right">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {kits.map((k) => (
      <TableRow key={k.id}>
      <TableCell className="text-[var(--color-text)]">{k.title}</TableCell>
      <TableCell className="text-[var(--color-text)]">{k.cuisine}</TableCell>
      <TableCell className="text-[var(--color-text)]">${k.price.toFixed(2)}</TableCell>
      <TableCell className="text-[var(--color-text)]"><Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">{k.status}</Chip></TableCell>
      <TableCell className="text-right">
      <div className="flex justify-end gap-2">
      <Link to={`/chef/kits/${k.id}/edit`}><Button size="sm" className="rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Edit</Button></Link>
      <Button size="sm" className="rounded-full bg-[var(--color-accent)] text-[var(--color-text)]">Archive</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardBody className="p-4 flex items-center justify-between">
      <div>
      <h3 className="text-[var(--color-text)] font-semibold">Create your next hit</h3>
      <p className="text-[var(--color-text)] text-sm opacity-80">Experiment with seasonal ingredients and crowd favorites.</p>
      </div>
      <Link to="/chef/kits/new"><Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Create kit</Button></Link>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
