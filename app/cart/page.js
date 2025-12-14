"use client";

import Link from 'next/link';
import Header from '@/components/Header';
import { useCart } from '@/lib/CartContext';
import styles from './page.module.css';

export default function Cart() {
    const { items, removeItem, updateQuantity, totalPrice } = useCart();

    return (
        <>
            <Header />
            <main className={styles.container}>
                <h1 className={styles.heading}>Your Sleigh</h1>

                {items.length === 0 ? (
                    <div className={styles.emptyCart}>
                        <p>Your sleigh is empty!</p>
                        <Link href="/" style={{ textDecoration: 'underline', color: 'var(--color-primary)', marginTop: '1rem', display: 'inline-block' }}>
                            Start shopping
                        </Link>
                    </div>
                ) : (
                    <div>
                        <div className={styles.cartList}>
                            {items.map(item => (
                                <div key={item.id} className={styles.cartItem}>
                                    <img src={item.image} alt={item.name} className={styles.itemImage} />
                                    <div className={styles.itemInfo}>
                                        <h3>{item.name}</h3>
                                        <p className={styles.itemPrice}>${item.price}</p>
                                    </div>
                                    <div className={styles.actions}>
                                        <div className={styles.quantityControls}>
                                            <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                            <span>{item.quantity}</span>
                                            <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                        </div>
                                        <button className={styles.removeBtn} onClick={() => removeItem(item.id)}>Remove</button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={styles.summary}>
                            <div className={styles.totalRow}>
                                <span>Total:</span>
                                <span>₹{totalPrice.toFixed(2)}</span>
                            </div>
                            <Link href="/checkout">
                                <button className={styles.checkoutBtn}>Proceed to Checkout</button>
                            </Link>
                        </div>
                    </div>
                )}
            </main>
        </>
    );
}
