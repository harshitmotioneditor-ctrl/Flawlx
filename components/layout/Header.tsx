"use client";

import Link from "next/link";
import { Search, ShoppingBag, User, Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const NAV_LEFT = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Skin Concern", href: "/skin-concerns" },
];

const NAV_RIGHT = [
    { name: "Blog", href: "/blog" },
    { name: "About Us", href: "/about-us" },
];

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="w-full bg-background text-foreground border-b border-border/10">
            {/* Top Bar */}
            <div className="bg-primary text-primary-foreground text-xs py-2 px-4 flex justify-between items-center">
                <div className="flex gap-4">
                    {/* Placeholder for top bar links if any */}
                    <span>Free Shipping on Orders Over $50</span>
                </div>
                <div className="flex gap-4">
                    <Link href="/contact" className="hover:underline">Contact</Link>
                    <Link href="/track-order" className="hover:underline">Track Order</Link>
                </div>
            </div>

            {/* Main Header */}
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden p-2"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Left Nav (Desktop) */}
                <nav className="hidden lg:flex items-center gap-6 flex-1 justify-start">
                    {NAV_LEFT.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium uppercase tracking-wide hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Logo (Center) */}
                <div className="flex-shrink-0 mx-4">
                    <Link href="/" className="text-2xl font-black tracking-widest uppercase">
                        FLAWLX
                    </Link>
                </div>

                {/* Right Nav (Desktop) */}
                <nav className="hidden lg:flex items-center gap-6 flex-1 justify-end">
                    {NAV_RIGHT.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium uppercase tracking-wide hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* Icons */}
                    <div className="flex items-center gap-4 ml-4 border-l pl-4 border-border/20">
                        <button className="hover:text-primary transition-colors">
                            <User size={20} />
                        </button>
                        <button className="hover:text-primary transition-colors">
                            <Heart size={20} />
                        </button>
                        <button className="hover:text-primary transition-colors relative">
                            <ShoppingBag size={20} />
                            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] w-4 h-4 flex items-center justify-center rounded-full">0</span>
                        </button>
                    </div>
                </nav>

                {/* Mobile Icons (Right) */}
                <div className="lg:hidden flex items-center gap-4">
                    <button>
                        <ShoppingBag size={20} />
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 top-[112px] bg-background z-50 border-t p-6 flex flex-col gap-4">
                    {[...NAV_LEFT, ...NAV_RIGHT].map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-lg font-medium border-b py-2"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </header>
    );
}
