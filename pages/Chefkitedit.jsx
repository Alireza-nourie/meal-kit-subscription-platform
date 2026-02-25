import React from "react";
import { Button, Card, CardBody, CardHeader, Input, Select, SelectItem, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";
import { useParams } from "react-router-dom";

export default function Chefkitedit() {
    const { id: kitId } = useParams();
    const [title, setTitle] = React.useState("Spicy Ramen Bowl");
    const [cuisine, setCuisine] = React.useState("Japanese");
    const [price, setPrice] = React.useState("22.50");
    const [time, setTime] = React.useState("25");
    const [ingItem, setIngItem] = React.useState("");
    const [ingQty, setIngQty] = React.useState("");
    const [ingredients, setIngredients] = React.useState([
      { item: "Noodles", qty: "200g" },
      { item: "Broth", qty: "300ml" },
    ]);
    const addIngredient = () => {
      if (!ingItem || !ingQty) return;
      setIngredients((prev) => [...prev, { item: ingItem, qty: ingQty }]);
      setIngItem(""); setIngQty("");
    };
    const removeIngredient = (idx) => {
      setIngredients((prev) => prev.filter((_, i) => i !== idx));
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h2 className="text-[var(--color-text)] text-xl font-semibold">Edit Kit #{kitId}</h2></CardHeader>
      <CardBody className="p-4">
      <Tabs classNames={{ tabList: "bg-[var(--color-background)]/40 rounded-xl p-1", cursor: "bg-[var(--color-primary)]" }}>
      <Tab key="details" title="Details">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
      <Input label="Title" value={title} onValueChange={setTitle} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Select label="Cuisine" selectedKeys={[cuisine]} onSelectionChange={(keys) => setCuisine(Array.from(keys)[0] || cuisine)} classNames={{ trigger: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      {["Italian","Japanese","Mexican","Indian"].map((c) => (<SelectItem key={c}>{c}</SelectItem>))}
      </Select>
      <Input label="Price" value={price} onValueChange={setPrice} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Prep time (min)" value={time} onValueChange={setTime} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      </div>
      <div className="flex justify-end pt-4"><Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => {}}>Save</Button></div>
      </Tab>
      <Tab key="ingredients" title="Ingredients">
      <div className="pt-4 space-y-3">
      <div className="flex gap-2">
      <Input label="Item" value={ingItem} onValueChange={setIngItem} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Qty" value={ingQty} onValueChange={setIngQty} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Button className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)]" onPress={addIngredient}>Add</Button>
      </div>
      <Table aria-label="Ingredients" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">ITEM</TableColumn>
      <TableColumn className="text-[var(--color-text)]">QTY</TableColumn>
      <TableColumn className="text-[var(--color-text)] text-right">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {ingredients.map((it, idx) => (
      <TableRow key={idx}>
      <TableCell className="text-[var(--color-text)]">{it.item}</TableCell>
      <TableCell className="text-[var(--color-text)]">{it.qty}</TableCell>
      <TableCell className="text-right"><Button size="sm" className="rounded-full bg-[var(--color-accent)] text-[var(--color-text)]" onPress={() => removeIngredient(idx)}>Remove</Button></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </Tab>
      </Tabs>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
