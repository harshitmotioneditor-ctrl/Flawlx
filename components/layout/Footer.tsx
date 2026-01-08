import Link from "next/link";
import { Facebook, Instagram, Send, Youtube } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
            <div className="container mx-auto px-4">

                {/* Newsletter Section */}
                <div className="flex flex-col md:flex-row justify-between items-center bg-background p-8 mb-12 rounded-lg shadow-sm">
                    <div className="mb-6 md:mb-0">
                        <h3 className="text-2xl font-bold mb-2">Join our newsletter</h3>
                        <p className="text-muted-foreground">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                    </div>
                    <div className="flex w-full md:w-auto gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 md:w-80 px-4 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                        <button className="bg-primary text-primary-foreground px-6 py-2 rounded-md hover:opacity-90 transition-opacity uppercase font-bold text-sm">
                            Subscribe
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                    {/* Logo & About */}
                    <div className="md:col-span-1">
                        <Link href="/" className="text-2xl font-black tracking-widest uppercase block mb-6">
                            FLAWLX
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Experience deep hydration with Flawlx's premium Bio-Collagen Face Mask. Unlock overnight nourishment, pore refinement, and radiant skin.
                        </p>
                    </div>

                    {/* Help Column */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 uppercase">Help</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/track-order" className="hover:text-primary transition-colors">Track Your Order</Link></li>
                            <li><Link href="/shipping-returns" className="hover:text-primary transition-colors">Shipping & Returns</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                            <li><Link href="/faqs" className="hover:text-primary transition-colors">FAQs</Link></li>
                        </ul>
                    </div>

                    {/* Shop Column */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 uppercase">Shop</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/shop" className="hover:text-primary transition-colors">Shop All</Link></li>
                            <li><Link href="/best-sellers" className="hover:text-primary transition-colors">Best Sellers</Link></li>
                            <li><Link href="/new-arrivals" className="hover:text-primary transition-colors">New Arrivals</Link></li>
                            <li><Link href="/quiz" className="hover:text-primary transition-colors">Skincare Quiz</Link></li>
                        </ul>
                    </div>

                    {/* Follow Us Column */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 uppercase">Follow Us</h4>
                        <div className="flex gap-4">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-background rounded-full hover:text-primary transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-background rounded-full hover:text-primary transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-background rounded-full hover:text-primary transition-colors">
                                <Youtube size={20} />
                            </a>
                            <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" className="p-2 bg-background rounded-full hover:text-primary transition-colors">
                                <Send size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-border/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Flawlx. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
                        <Link href="/terms" className="hover:underline">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
