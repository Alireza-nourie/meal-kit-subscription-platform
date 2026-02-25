import React from "react";
import { Button, Card, CardBody, CardHeader, Checkbox, Input } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [remember, setRemember] = React.useState(true);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <section className="w-full flex items-center justify-center py-10">
      <Card className="w-full max-w-md rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-5 text-center"><h1 className="text-[var(--color-text)] text-2xl font-bold">Welcome Back</h1></CardHeader>
      <CardBody className="p-5 space-y-4">
      <Input label="Email" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Password" type="password" value={password} onValueChange={setPassword} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <div className="flex items-center justify-between">
      <Checkbox isSelected={remember} onValueChange={setRemember} className="text-[var(--color-text)]">Remember me</Checkbox>
      <Link to="/signup" className="text-[var(--color-primary)] text-sm">Create account</Link>
      </div>
      <Button className="w-full rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => {}}>Login</Button>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
