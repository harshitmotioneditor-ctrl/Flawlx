
import { ProductCard, type Product } from './ProductCard';

const PRODUCTS: Product[] = [
    {
        id: 7967,
        name: 'Flawlx Bio-Collagen Real Deep Hydrating Face Mask | Pore Minimizing, Elasticity Boosting- 45g (10-Pack)',
        price: '$45.00',
        oldPrice: '$99.00',
        image: '/oldsite/images/shop/mask-pack-square.png',
        rating: 5,
        sale: true,
        categories: ['Facial Mask', 'Anti-aging']
    },
    {
        id: 8067,
        name: 'Flawlx Collagen Overnight Wrapping Mask – For Hydration, Elasticity & Radiant-Looking Skin, 3.38 fl oz',
        price: '$24.00',
        image: '/oldsite/images/shop/wrapping-mask-square.jpg',
        rating: 5,
        categories: ['Facial Mask', 'Skin Repair']
    },
    {
        id: 7973,
        name: 'Flawlx Bio-Collagen Real Deep Hydrating Face Mask | Pore Minimizing, Elasticity Boosting- 45g (5-Pack)',
        price: '$29.00',
        oldPrice: '$49.00',
        image: '/oldsite/images/shop/mask-pack-square.png', // Reusing image
        rating: 4,
        sale: true,
        categories: ['Facial Mask']
    },
    {
        id: 9999, // Placeholder for new arrival
        name: 'Flawlx Premium Gel Mask Set (Limited Edition)',
        price: '$55.00',
        image: '/oldsite/images/shop/new-arrival-1.png',
        rating: 5,
        categories: ['Sets', 'New Arrival']
    }
];

export function ProductGrid() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
