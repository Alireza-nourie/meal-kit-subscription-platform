import React from "react";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Input, Select, SelectItem } from "@heroui/react";

export default function Profile() {
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [cuisine, setCuisine] = React.useState("Any");
    const [diet, setDiet] = React.useState("None");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h2 className="text-[var(--color-text)] text-xl font-semibold">Profile</h2></CardHeader>
      <CardBody className="p-4 space-y-4">
      <div className="flex items-center gap-4">
      <Avatar name="U" className="w-14 h-14" />
      <div>
      <p className="text-[var(--color-text)] font-medium">{name || "Your Name"}</p>
      <Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Member</Chip>
      </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Input label="Full name" value={name} onValueChange={setName} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Email" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Select label="Cuisine preference" selectedKeys={[cuisine]} onSelectionChange={(keys) => setCuisine(Array.from(keys)[0] || cuisine)} classNames={{ trigger: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      {["Any", "Italian", "Mexican", "Indian"].map((c) => (<SelectItem key={c}>{c}</SelectItem>))}
      </Select>
      <Select label="Diet" selectedKeys={[diet]} onSelectionChange={(keys) => setDiet(Array.from(keys)[0] || diet)} classNames={{ trigger: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      {["None", "Vegan", "Vegetarian", "Keto"].map((d) => (<SelectItem key={d}>{d}</SelectItem>))}
      </Select>
      </div>
      <div className="flex justify-end">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Save changes</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
