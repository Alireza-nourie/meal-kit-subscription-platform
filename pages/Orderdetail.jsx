import React from "react";
import { BreadcrumbItem, Breadcrumbs, Card, CardBody, CardHeader, Chip, Progress } from "@heroui/react";
import { Link, useParams } from "react-router-dom";

export default function Orderdetail() {
    const { id: orderId } = useParams();
    const steps = ["Packed", "In transit", "Delivered"];
    const currentStep = 1;
    const progress = ((currentStep + 1) / steps.length) * 100;
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem><Link to="/" className="text-[var(--color-text)]">Home</Link></BreadcrumbItem>
      <BreadcrumbItem><Link to="/orders" className="text-[var(--color-text)]">Orders</Link></BreadcrumbItem>
      <BreadcrumbItem><span className="text-[var(--color-text)]">Order detail</span></BreadcrumbItem>
      </Breadcrumbs>
      <h1 className="text-[var(--color-text)] text-2xl font-bold">Order #{orderId}</h1>
      </section>
  <section>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] lg:col-span-1">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Order meta</h3></CardHeader>
      <CardBody className="p-4 space-y-2">
      <div className="flex justify-between text-sm"><span className="text-[var(--color-text)] opacity-80">Placed</span><span className="text-[var(--color-text)]">2026-02-21</span></div>
      <div className="flex justify-between text-sm"><span className="text-[var(--color-text)] opacity-80">Total</span><span className="text-[var(--color-text)]">$58.49</span></div>
      <div className="pt-2">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">In Transit</Chip>
      </div>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] lg:col-span-2">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Delivery tracking</h3></CardHeader>
      <CardBody className="p-4 space-y-4">
      <Progress value={progress} aria-label="Delivery progress" className="max-w-xl" classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
      <div className="grid grid-cols-3 gap-3 text-sm">
      {steps.map((s, i) => (
      <div key={s} className="flex flex-col items-center">
      <span className={`text-[var(--color-text)] ${i <= currentStep ? 'font-semibold' : 'opacity-60'}`}>{s}</span>
      </div>
      ))}
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
