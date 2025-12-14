"use client";

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import styles from './Header.module.css';
import { useCart } from '@/lib/CartContext';

export default function Header() {
    const { totalItems } = useCart();

    return (
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>
                Santa's Hampers
            </Link>

            <nav className={styles.nav}>
                <Link href="/" className={styles.navLink}>Home</Link>
                <Link href="/tracking" className={styles.navLink}>Track Order</Link>

                <Link href="/cart" className={styles.cartIcon}>
                    <ShoppingBag size={24} />
                    {totalItems > 0 && <span className={styles.cartCount}>{totalItems}</span>}
                </Link>
            </nav>
        </header>
    );
}
