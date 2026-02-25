import React from "react";
import { Badge, Button, Card, CardBody, CardHeader, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Adminusers() {
    const roles = ["User","Chef","Admin"];
    const [users, setUsers] = React.useState([
      { id: 1, name: "Alex Johnson", email: "alex@example.com", role: "User" },
      { id: 2, name: "Jamie Lee", email: "jamie@example.com", role: "Chef" },
      { id: 3, name: "Chris Kim", email: "chris@example.com", role: "Admin" },
    ]);
    const changeRole = (id, role) => {
      setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h2 className="text-[var(--color-text)] text-xl font-semibold">Users & Roles</h2></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Users table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">EMAIL</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROLE</TableColumn>
      <TableColumn className="text-[var(--color-text)] text-right">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {users.map((u) => (
      <TableRow key={u.id}>
      <TableCell className="text-[var(--color-text)]">{u.name}</TableCell>
      <TableCell className="text-[var(--color-text)]">{u.email}</TableCell>
      <TableCell className="text-[var(--color-text)]"><Chip size="sm" className={`rounded-full ${u.role === 'Admin' ? 'bg-[var(--color-accent)]/20 text-[var(--color-accent)]' : 'bg-[var(--color-primary)]/20 text-[var(--color-primary)]'}`}>{u.role}</Chip></TableCell>
      <TableCell className="text-right">
      <Dropdown>
      <DropdownTrigger>
      <Button size="sm" className="rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Change role</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Role actions" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      {roles.map((r) => (
      <DropdownItem key={r} onClick={() => changeRole(u.id, r)}>{r}</DropdownItem>
      ))}
      </DropdownMenu>
      </Dropdown>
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
