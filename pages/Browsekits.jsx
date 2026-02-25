import React from "react";
import MealKitCard from "../components/MealKitCard";
import PaginationControl from "../components/PaginationControl";
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Checkbox, Chip, Input, Select, SelectItem } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Browsekits() {
    const [cuisine, setCuisine] = React.useState("");
    const [time, setTime] = React.useState("");
    const [diets, setDiets] = React.useState([]);
    const cuisineOptions = [
      { key: "all", label: "All" },
      { key: "italian", label: "Italian" },
      { key: "mexican", label: "Mexican" },
      { key: "indian", label: "Indian" },
      { key: "thai", label: "Thai" },
    ];
    const dietOptions = [
      { key: "vegan", label: "Vegan" },
      { key: "vegetarian", label: "Vegetarian" },
      { key: "keto", label: "Keto" },
      { key: "glutenfree", label: "Gluten-free" },
    ];
    const activeFilters = [
      cuisine && `Cuisine: ${cuisine}`,
      time && `Max: ${time} min`,
      ...diets.map((d) => `Diet: ${d}`)
    ].filter(Boolean);
    const toggleDiet = (key, selected) => {
      setDiets((prev) => selected ? [...prev, key] : prev.filter((x) => x !== key));
    };
    const handleClear = () => {
      setCuisine("");
      setTime("");
      setDiets([]);
    };
    const handleApply = () => {
      // Integrate with search params or data layer
    };
    const [page, setPage] = React.useState(1);
    const total = 10;
    const items = [
      { title: "Pasta Primavera", image: "https://pixabay.com/get/gc77a660a1a4de2f50996769f84376adf2729245897ca648c1660252475c8be7d6bcb7a196350fabb9cff797e784547288b533447c41e1b2a33575b91803502b8_640.jpg", price: 20.0, tags: ["Vegetarian"] },
      { title: "Grilled Salmon", image: "https://pixabay.com/get/g4bca0a5964428ddbc9d93fcd7348c67c5d09212f3376946e1d1be8398457b63270b77389464ab41b00e575ce1efb0cc6ed0a2b8ad3ec6538010995c70542d425_640.jpg", price: 28.0, tags: ["Seafood"] },
      { title: "Beef Stir Fry", image: "https://pixabay.com/get/g55b6a1c0f023ef363018467a7adf016a4e33788e044d94f1b656ff04b044416c7a3f6188ae65f912be978b6a9c3f982abdc64d089d33ee9813688b8e2ef11947_640.jpg", price: 24.0, tags: ["Quick"] },
      { title: "Falafel Wraps", image: "https://pixabay.com/get/g8af20f8cd2c558e5b954c5cd8c869e5b8ae3653dfb609ac7e10647f7bfaef0336110ae6cd02d595b6e6167b71cd421bddfc8bba7ffedf99ffdb3d8735cb05329_640.jpg", price: 19.0, tags: ["Vegan"] },
      { title: "Teriyaki Chicken", image: "https://pixabay.com/get/gb2f3b8797e155341e7a2f7fd1d29d5a8b8d679a67dc3f15265182a8cc3a9e98fd1c24c4b348cde15ef807dec7744f369af23887242ffa181822020dd9d88809d_640.jpg", price: 23.0, tags: ["Family"] },
      { title: "Caprese Skewers", image: "https://pixabay.com/get/gb02a9d2f3619e66ad71ad381782b62b450a5f0dcac4509d539ea0d19de70719c83b045bc863c3fe746ba500dfa7bb949c27f85402c3fc0b0b4a107c0b19ffa63_640.jpg", price: 16.0, tags: ["Snack"] },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section>
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem><Link to="/" className="text-[var(--color-text)]">Home</Link></BreadcrumbItem>
      <BreadcrumbItem><span className="text-[var(--color-text)]">Browse Kits</span></BreadcrumbItem>
      </Breadcrumbs>
      <h1 className="text-[var(--color-text)] text-2xl font-bold">Browse Kits</h1>
      </section>
  <section>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <Card className="lg:col-span-1 rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Filters</h3></CardHeader>
      <CardBody className="p-4 space-y-4">
      <Select label="Cuisine" selectedKeys={cuisine ? [cuisine] : []} onSelectionChange={(keys) => setCuisine(Array.from(keys)[0] || "")} classNames={{ trigger: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      {cuisineOptions.map((c) => (<SelectItem key={c.key} className="text-[var(--color-text)]">{c.label}</SelectItem>))}
      </Select>
      <Input label="Max time (min)" value={time} onValueChange={setTime} classNames={{ inputWrapper: "h-12 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <div className="space-y-2">
      {dietOptions.map((d) => (
      <Checkbox key={d.key} isSelected={diets.includes(d.key)} onValueChange={(v) => toggleDiet(d.key, v)} className="text-[var(--color-text)]">{d.label}</Checkbox>
      ))}
      </div>
      <div className="flex gap-2">
      <Button onPress={handleClear} className="rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Clear</Button>
      <Button onPress={handleApply} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Apply</Button>
      </div>
      {activeFilters.length > 0 && (
      <div className="pt-2 flex flex-wrap gap-2">
      {activeFilters.map((f, i) => (<Chip key={i} size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{f}</Chip>))}
      </div>
      )}
      </CardBody>
      </Card>

      <div className="lg:col-span-3" id="results-anchor"></div>
      </div>
      </section>
  <section>
      <div className="flex items-center justify-between">
      <h2 className="text-[var(--color-text)] text-xl font-semibold">Results</h2>
      <span className="text-[var(--color-text)] text-sm opacity-80">{items.length} kits</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((k, idx) => (
      <MealKitCard key={idx} kit={k} imageUrl={k.image} onClick={() => {}} onAddToCart={() => {}} />
      ))}
      </div>
      <PaginationControl page={page} total={total} onPaginate={setPage} />
      </section>
      </div>
    </div>
  );
}
