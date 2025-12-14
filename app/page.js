import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import { hampers } from '@/lib/data';

export default function Home() {
    return (
        <main>
            <Header />
            <Hero />
            <div id="products" className="container" style={{ paddingBottom: '4rem' }}>
                <div style={{ padding: '4rem 0 2rem', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Our Curated Collection</h2>
                    <p style={{ fontSize: '1.2rem', color: '#666' }}>Find the perfect gift for everyone on your list.</p>
                </div>
                <ProductGrid hampers={hampers} />
            </div>
        </main>
    );
}
