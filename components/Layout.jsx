
        import React, { useEffect, useState } from "react";
import { Button, Input, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Badge, Chip, Switch, Card, CardBody } from "@heroui/react";
import { NavLink, useLocation } from "react-router-dom";
import { HomeIcon, MapIcon, BellIcon, MagnifyingGlassIcon, UserIcon, Cog6ToothIcon, AdjustmentsHorizontalIcon, CalendarIcon, StarIcon, FireIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
  const root = document.documentElement;
  if (isLight) {
  root.setAttribute('data-theme', 'light');
  } else {
  root.removeAttribute('data-theme');
  }
  }, [isLight]);

  const handleToggleTheme = (value) => {
  setIsLight(value);
  };

  const navItems = [
  { to: '/', label: 'Home', icon: <HomeIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/browse', label: 'Browse Kits', icon: <MapIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/checkout', label: 'Checkout', icon: <ChevronRightIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/orders', label: 'Orders', icon: <CalendarIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/subscriptions', label: 'Subscriptions', icon: <StarIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/profile', label: 'Profile', icon: <UserIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/settings', label: 'Settings', icon: <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/chef', label: 'Chef', icon: <FireIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/notifications', label: 'Notifications', icon: <BellIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/login', label: 'Login', icon: <UserIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/signup', label: 'Signup', icon: <UserIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/admin', label: 'Admin', icon: <AdjustmentsHorizontalIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  ];
        return (
            <div className="min-h-screen w-full flex bg-[var(--color-background)] text-[var(--color-text)]">
    {/* Sidebar */}
    <aside className="hidden md:flex w-64 flex-col border-r border-[var(--color-border)]/60 bg-[var(--color-surface)]/60 backdrop-blur-xl p-4 gap-3">
    <div className="flex items-center gap-3 px-2 py-3">
    <div className="w-8 h-8 rounded-xl bg-[var(--color-primary)] shadow-primary" />
    <span className="text-[var(--color-text)] font-extrabold text-base leading-none">Meal Kit Subscription Platform</span>
    </div>
    <nav className="flex flex-col gap-1">
    {navItems.map((item) => (
    <NavLink
    key={item.to}
    to={item.to}
    className="flex items-center gap-3 px-3 py-2 rounded-xl text-[var(--color-text)] hover:bg-[var(--color-primary)]/10 transition-colors duration-200"
    activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]"
    >
    {item.icon}
    <span className="text-[var(--color-text)]">{item.label}</span>
    </NavLink>
    ))}
    </nav>

    <Card className="mt-auto rounded-2xl border border-[var(--color-border)]/60 bg-[var(--color-background)]/60">
    <CardBody>
    <p className="text-[var(--color-text)] text-sm font-medium">Tip</p>
    <p className="text-[var(--color-text)] text-xs opacity-80 mt-1">Use filters and search to quickly find meal kits that match your preferences.</p>
    </CardBody>
    </Card>
    </aside>

    {/* Main content */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header */}
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[var(--color-background)]/80 border-b border-[var(--color-border)]/60">
    <div className="h-16 flex items-center gap-3 px-3 md:px-6">
    {/* Mobile menu placeholder spacing */}
    <div className="md:hidden w-8 h-8" />
    <div className="flex-1 min-w-0">
    <Input
    aria-label="Search meal kits"
    placeholder="Search meal kits, cuisines, chefs..."
    value={search}
    onValueChange={setSearch}
    labelPlacement="outside"
    classNames={{
    base: "w-full",
    inputWrapper: "backdrop-blur-sm bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-xl focus-within:border-[var(--color-primary)]",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
    label: "text-[var(--color-text)]"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)] pointer-events-none" />}
    />
    </div>

    <Switch
    aria-label="Toggle theme"
    isSelected={isLight}
    onValueChange={handleToggleTheme}
    size="md"
    color="secondary"
    className="px-2"
    thumbIcon={({ isSelected, className }) => (
    isSelected ? <span className={className}><span className="sr-only">Light</span></span> : <span className={className}><span className="sr-only">Dark</span></span>
    )}
    >
    <span className="text-[var(--color-text)] text-xs">{isLight ? "Light" : "Dark"}</span>
    </Switch>

    {/* Notifications */}
    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </DropdownTrigger>
    <DropdownMenu
    aria-label="Notifications"
    classNames={{
    base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[260px]",
    item: "text-[var(--color-text)] data-[hover=true]:bg-[var(--color-primary)]/10"
    }}
    >
    <DropdownItem key="empty" className="opacity-80">No new notifications</DropdownItem>
    </DropdownMenu>
    </Dropdown>

    {/* User menu */}
    <Dropdown>
    <DropdownTrigger>
    <Button className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] px-2">
    <div className="flex items-center gap-2">
    <Avatar name="U" className="w-7 h-7 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] text-sm">Account</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu
    aria-label="User actions"
    classNames={{
    base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[220px]",
    item: "text-[var(--color-text)] data-[hover=true]:bg-[var(--color-primary)]/10"
    }}
    >
    <DropdownItem key="profile">Profile</DropdownItem>
    <DropdownItem key="settings">Settings</DropdownItem>
    <DropdownItem key="logout" color="danger">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </div>
    </header>

    <main className="flex-1 p-3 md:p-6">
    {children}
    </main>
    </div>
    </div>
        );
        }
