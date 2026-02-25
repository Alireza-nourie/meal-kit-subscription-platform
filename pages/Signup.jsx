import React from "react";
import { Button, Card, CardBody, CardHeader, Checkbox, Input, Select, SelectItem } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Signup() {
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [role, setRole] = React.useState("User");
    const [agree, setAgree] = React.useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <section className="w-full flex items-center justify-center py-10">
      <Card className="w-full max-w-md rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-5 text-center"><h1 className="text-[var(--color-text)] text-2xl font-bold">Create Account</h1></CardHeader>
      <CardBody className="p-5 space-y-4">
      <Input label="Full name" value={name} onValueChange={setName} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Email" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Password" type="password" value={password} onValueChange={setPassword} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Select label="Role" selectedKeys={[role]} onSelectionChange={(keys) => setRole(Array.from(keys)[0] || role)} classNames={{ trigger: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      {["User","Chef"].map((r) => (<SelectItem key={r}>{r}</SelectItem>))}
      </Select>
      <div className="flex items-center gap-2">
      <Checkbox isSelected={agree} onValueChange={setAgree} className="text-[var(--color-text)]">I agree to terms</Checkbox>
      </div>
      <Button className="w-full rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => {}}>Sign up</Button>
      <p className="text-[var(--color-text)] text-sm text-center">Already have an account? <Link to="/login" className="text-[var(--color-primary)]">Login</Link></p>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
