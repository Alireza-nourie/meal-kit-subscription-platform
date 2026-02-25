import React from "react";
import FilterBar from "../components/FilterBar";
import MealKitCard from "../components/MealKitCard";
import { CheckIcon, MagnifyingGlassIcon, TruckIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Image, Input } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Landing() {
    const [search, setSearch] = React.useState("");
    const kits = [
      { title: "Spicy Ramen Bowl", image: "https://pixabay.com/get/g985313f73f3219b4236b2ba0e84f0f9b7795634f7e5be5b35f5e7fb7a49e97e9c884179ee90dc94dc33bcb27f5e3352e1f428c7cc090900a512cda75af7e923d_640.jpg", price: 22.5, isPopular: true, tags: ["Quick", "Comfort"] },
      { title: "Mediterranean Salad", image: "https://pixabay.com/get/g143abcc8748ca8055cc07e7824f62e2f36c851c9ed49fd6af3e0e2b28e92fe6f3d0ca80c607f093f95feed5cc5cfd78bb3825b9ec976c65ba27f8c98a7f77a72_640.jpg", price: 18.0, tags: ["Fresh", "Vegan"] },
      { title: "Herb Roasted Chicken", image: "https://pixabay.com/get/g11112d96491bf188408b57b76cb7f4f679cacd8aeb79a228cb612dd9480c3b569fa3cdf1dc46285d97c95e83699f113d0548d45a763d3cf36ba4bccae3ebe37d_640.jpg", price: 26.0, tags: ["Family", "Protein"] },
      { title: "Sushi Night Kit", image: "https://pixabay.com/get/g660f64a961bfc1b62d044be99672ec3b1cbac8fc080f2c15e5bf06730c520f74ff1e5fc902877eb24c185a579816079dd996db8d7b39efa3a72b02707dc3ea1d_640.jpg", price: 29.5, isPopular: true, tags: ["Date Night", "Seafood"] },
      { title: "Vegan Buddha Bowl", image: "https://pixabay.com/get/g085ce9f880baa2b2fb9f296cddd71a6c914fbcd267078f09c1b851189c46b67435e380369df5643a51b525be5655007ab0168d1712b0e6c2ac7faf711bb0b378_640.jpg", price: 20.0, tags: ["Vegan", "Gluten-free"] },
      { title: "Taco Fiesta", image: "https://pixabay.com/get/g8da8abe332a86088a46a813a188038fed77bd578f0bb1ad6a5c5b00631e589550aeae28e2f859be2f880f1ff0d8819bb381cd4c39cb5b99e3bfefcf49bc6ca03_640.jpg", price: 24.0, tags: ["Spicy", "Share"] }
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-primary)]/80 to-[var(--color-secondary)]/80 p-6 md:p-10">
      <div className="absolute inset-0 -z-10 opacity-20">
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 p-4">
      {[
      "https://pixabay.com/get/g985313f73f3219b4236b2ba0e84f0f9b7795634f7e5be5b35f5e7fb7a49e97e9c884179ee90dc94dc33bcb27f5e3352e1f428c7cc090900a512cda75af7e923d_640.jpg",
      "https://pixabay.com/get/g143abcc8748ca8055cc07e7824f62e2f36c851c9ed49fd6af3e0e2b28e92fe6f3d0ca80c607f093f95feed5cc5cfd78bb3825b9ec976c65ba27f8c98a7f77a72_640.jpg",
      "https://pixabay.com/get/g11112d96491bf188408b57b76cb7f4f679cacd8aeb79a228cb612dd9480c3b569fa3cdf1dc46285d97c95e83699f113d0548d45a763d3cf36ba4bccae3ebe37d_640.jpg",
      "https://pixabay.com/get/g660f64a961bfc1b62d044be99672ec3b1cbac8fc080f2c15e5bf06730c520f74ff1e5fc902877eb24c185a579816079dd996db8d7b39efa3a72b02707dc3ea1d_640.jpg",
      "https://pixabay.com/get/g085ce9f880baa2b2fb9f296cddd71a6c914fbcd267078f09c1b851189c46b67435e380369df5643a51b525be5655007ab0168d1712b0e6c2ac7faf711bb0b378_640.jpg",
      "https://pixabay.com/get/g8da8abe332a86088a46a813a188038fed77bd578f0bb1ad6a5c5b00631e589550aeae28e2f859be2f880f1ff0d8819bb381cd4c39cb5b99e3bfefcf49bc6ca03_640.jpg"
      ].map((src, i) => (
      <Image key={i} removeWrapper src={src} alt="hero mosaic" className="w-full h-24 md:h-28 object-cover rounded-xl" />
      ))}
      </div>
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-4">
      <Chip size="sm" className="rounded-full bg-[var(--color-background)]/30 text-[var(--color-text)]">Fresh every week</Chip>
      <h1 className="text-[var(--color-text)] text-3xl md:text-5xl font-extrabold">Discover chef-crafted meal kits</h1>
      <p className="text-[var(--color-text)]/90 text-base md:text-lg">Cook restaurant-quality meals at home with pre-portioned ingredients and easy recipes.</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
      <Input
      aria-label="Search meal kits"
      placeholder="Search cuisines, ingredients, chefs..."
      value={search}
      onValueChange={setSearch}
      labelPlacement="outside"
      classNames={{
      base: "sm:min-w-[360px]",
      inputWrapper: "backdrop-blur-sm bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-full focus-within:border-[var(--color-primary)]",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
      label: "text-[var(--color-text)]"
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)] pointer-events-none" />}
      />
      <Link to="/browse">
      <Button size="md" className="rounded-full bg-[var(--color-background)] text-[var(--color-text)] hover:bg-[var(--color-surface)] px-6">Browse kits</Button>
      </Link>
      <Link to="/signup">
      <Button size="md" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90 px-6">Get started</Button>
      </Link>
      </div>
      </div>
      </section>
  <section>
  <FilterBar />
  </section>
  <section>
      <div className="flex items-center justify-between mb-2">
      <h2 className="text-[var(--color-text)] text-xl font-semibold">Featured kits</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {kits.map((k, idx) => (
      <MealKitCard key={idx} kit={k} imageUrl={k.image} onClick={() => {}} onAddToCart={() => {}} />
      ))}
      </div>
      </section>
  <section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
      { title: "Pick your plan", desc: "Choose from flexible weekly plans tailored to your lifestyle." },
      { title: "We deliver fresh", desc: "Pre-portioned ingredients arrive at your door, chilled and on time." },
      { title: "Cook & enjoy", desc: "Follow simple steps and enjoy restaurant-quality meals at home." },
      ].map((s, i) => (
      <Card key={i} className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-4">
      <h3 className="text-[var(--color-text)] font-semibold text-base">{i + 1}. {s.title}</h3>
      </CardHeader>
      <CardBody className="p-4 pt-0">
      <p className="text-[var(--color-text)] text-sm opacity-90">{s.desc}</p>
      <div className="pt-4">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90">Learn more</Button>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}
