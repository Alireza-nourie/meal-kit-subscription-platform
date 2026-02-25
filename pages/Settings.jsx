import React from "react";
import { Button, Card, CardBody, CardHeader, Checkbox, Chip, Input, Switch } from "@heroui/react";

export default function Settings() {
    const [emailNotif, setEmailNotif] = React.useState(true);
    const [smsNotif, setSmsNotif] = React.useState(false);
    const [marketing, setMarketing] = React.useState(false);
    const [product, setProduct] = React.useState(true);
    const [current, setCurrent] = React.useState("");
    const [next, setNext] = React.useState("");
    const [confirm, setConfirm] = React.useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Preferences</h3></CardHeader>
      <CardBody className="p-4 space-y-3">
      <Switch isSelected={emailNotif} onValueChange={setEmailNotif} className="text-[var(--color-text)]">Email notifications</Switch>
      <Switch isSelected={smsNotif} onValueChange={setSmsNotif} className="text-[var(--color-text)]">SMS notifications</Switch>
      <div className="pt-2 flex gap-2">
      <Checkbox isSelected={marketing} onValueChange={setMarketing} className="text-[var(--color-text)]">Marketing emails</Checkbox>
      <Checkbox isSelected={product} onValueChange={setProduct} className="text-[var(--color-text)]">Product updates</Checkbox>
      </div>
      <div className="flex justify-end pt-2">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Security</h3></CardHeader>
      <CardBody className="p-4 space-y-3">
      <Input label="Current password" value={current} onValueChange={setCurrent} type="password" classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="New password" value={next} onValueChange={setNext} type="password" classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Confirm password" value={confirm} onValueChange={setConfirm} type="password" classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <div className="flex justify-end pt-2">
      <Button className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)]">Update password</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
