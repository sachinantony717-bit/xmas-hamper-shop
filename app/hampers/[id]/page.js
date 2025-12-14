"use client";

import Link from 'next/link';
import { hampers } from '@/lib/data';
import Header from '@/components/Header';
import styles from './page.module.css';
import { useCart } from '@/lib/CartContext';
import { useState } from 'react';

export default function HamperDetails({ params }) {
    const { addItem } = useCart();
    const [added, setAdded] = useState(false);
    const hamper = hampers.find(h => h.id === params.id);

    if (!hamper) {
        return <div>Hamper not found</div>;
    }

    const handleAddToCart = () => {
        addItem(hamper);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <>
            <Header />
            <main className={styles.container}>
                <Link href="/" className={styles.backLink}>← Back to Shop</Link>
                <div className={styles.grid}>
                    <div className={styles.imageWrapper}>
                        <img src={hamper.image} alt={hamper.name} className={styles.image} />
                    </div>
                    <div className={styles.details}>
                        <div>
                            <h1 className={styles.title}>{hamper.name}</h1>
                            <p className={styles.price}>₹{hamper.price}</p>
                        </div>

                        <p className={styles.description}>{hamper.description}</p>

                        <div>
                            <h3 className={styles.sectionTitle}>What's Inside?</h3>
                            <ul className={styles.list}>
                                {hamper.contents.map((item, index) => (
                                    <li key={index} className={styles.listItem}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <p style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#666' }}>
                                🚚 Delivery Estimate: <strong>{hamper.deliveryEstimate}</strong>
                            </p>
                            <button
                                className={styles.addToCartBtn}
                                onClick={handleAddToCart}
                                style={{ backgroundColor: added ? 'var(--color-secondary)' : 'var(--color-primary)' }}
                            >
                                {added ? 'Added to Sleigh! 🛷' : 'Add to Cart'}
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
