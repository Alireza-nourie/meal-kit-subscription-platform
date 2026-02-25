import React from "react";
import { Badge, BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Image, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import { Link, useParams } from "react-router-dom";

export default function Kitdetail() {
    const { id } = useParams();
    const title = "Chef's Signature Pasta";
    const image = "https://pixabay.com/get/g11112d96491bf188408b57b76cb7f4f679cacd8aeb79a228cb612dd9480c3b569fa3cdf1dc46285d97c95e83699f113d0548d45a763d3cf36ba4bccae3ebe37d_640.jpg";
    const desc = "A rich tomato-basil sauce over al dente pasta, topped with aged parmesan.";
    const tags = ["Italian", "Family", "30 min"];
    const price = 24.99;
    const ingredients = [
      { item: "Pasta", qty: "200g", note: "Spaghetti" },
      { item: "Tomato Sauce", qty: "150ml", note: "Basil" },
      { item: "Parmesan", qty: "30g", note: "Aged" },
    ];
    const nutrition = { Calories: "650 kcal", Protein: "24 g", Carbs: "85 g", Fat: "22 g" };
    const [portion, setPortion] = React.useState("2");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem><Link to="/" className="text-[var(--color-text)]">Home</Link></BreadcrumbItem>
      <BreadcrumbItem><Link to="/browse" className="text-[var(--color-text)]">Browse</Link></BreadcrumbItem>
      <BreadcrumbItem><span className="text-[var(--color-text)]">Kit details</span></BreadcrumbItem>
      </Breadcrumbs>
      <h1 className="text-[var(--color-text)] text-2xl font-bold">Kit details</h1>
      </section>
  <section>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardBody className="p-4 space-y-4">
      <Image removeWrapper src={image} alt={title} className="w-full h-72 object-cover rounded-xl" />
      <div className="flex items-start justify-between gap-4">
      <div>
      <h2 className="text-[var(--color-text)] text-xl font-semibold">{title}</h2>
      <div className="flex gap-2 mt-2 flex-wrap">
      {tags.map((t, idx) => (<Chip key={idx} size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{t}</Chip>))}
      </div>
      </div>
      <div className="text-right">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <span className="text-[var(--color-text)] text-sm">Rating</span>
      <span className="text-[var(--color-accent)] font-semibold">4.8</span>
      </div>
      </div>
      </div>
      <p className="text-[var(--color-text)] text-sm opacity-90">{desc}</p>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Purchase</h3></CardHeader>
      <CardBody className="p-4 space-y-3">
      <div className="flex items-baseline gap-2">
      <span className="text-[var(--color-text)] opacity-80">From</span>
      <span className="text-[var(--color-text)] font-semibold text-xl">${price}</span>
      </div>
      <div className="flex gap-2 pt-2">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90">Add to Cart</Button>
      <Button className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)] hover:opacity-90">Subscribe</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
  <section>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Ingredients</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Ingredients table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">ITEM</TableColumn>
      <TableColumn className="text-[var(--color-text)]">QTY</TableColumn>
      <TableColumn className="text-[var(--color-text)]">NOTES</TableColumn>
      </TableHeader>
      <TableBody>
      {ingredients.map((ing, idx) => (
      <TableRow key={idx}>
      <TableCell className="text-[var(--color-text)]">{ing.item}</TableCell>
      <TableCell className="text-[var(--color-text)]">{ing.qty}</TableCell>
      <TableCell className="text-[var(--color-text)]">{ing.note}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      <div className="flex flex-col gap-6">
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Nutrition</h3></CardHeader>
      <CardBody className="p-4 space-y-2">
      {Object.entries(nutrition).map(([k, v]) => (
      <div key={k} className="flex justify-between text-sm">
      <span className="text-[var(--color-text)] opacity-80">{k}</span>
      <span className="text-[var(--color-text)] font-medium">{v}</span>
      </div>
      ))}
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Portions</h3></CardHeader>
      <CardBody className="p-4 space-y-3">
      <Select label="Servings" selectedKeys={[portion]} onSelectionChange={(keys) => setPortion(Array.from(keys)[0] || "2")} classNames={{ trigger: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      {["2","4","6"].map((p) => (<SelectItem key={p}>{p}</SelectItem>))}
      </Select>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90">Update</Button>
      </CardBody>
      </Card>
      </div>
      </div>
      </section>
  <section>
  <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
  <CardBody className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
  <div className="flex items-center gap-3">
  <Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Flexible plan</Chip>
  <span className="text-[var(--color-text)] text-sm">Skip or pause anytime</span>
  </div>
  <div className="flex items-center gap-2">
  <Button className="rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Add to Cart</Button>
  <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Subscribe</Button>
  </div>
  </CardBody>
  </Card>
  </section>
      </div>
    </div>
  );
}
