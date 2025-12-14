"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link'; // Import Link for modal navigation
import Header from '@/components/Header';
import { useCart } from '@/lib/CartContext';
import styles from './page.module.css';

export default function Checkout() {
    const router = useRouter();
    const { items, totalPrice, clearCart } = useCart();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        date: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [generatedOrderId, setGeneratedOrderId] = useState('');

    // If cart is empty and we are NOT showing the success modal, redirect.
    // We check showSuccessModal because items will be cleared after success.
    if (items.length === 0 && !showSuccessModal) {
        if (typeof window !== 'undefined') router.push('/cart');
        return null;
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        const orderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        const newOrder = {
            id: orderId,
            customer: formData,
            items: items,
            total: totalPrice,
            status: 'Ordered',
            createdAt: new Date().toISOString()
        };

        // Save order
        const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
        localStorage.setItem('orders', JSON.stringify([newOrder, ...existingOrders]));

        clearCart();
        setGeneratedOrderId(orderId);
        setShowSuccessModal(true);
        setIsSubmitting(false);
        // DO NOT redirect here. Let the modal populate.
    };

    return (
        <>
            <Header />
            <main className={styles.container}>
                <h1 className={styles.heading}>Checkout</h1>

                {/* --- SUCCESS MODAL --- */}
                {showSuccessModal && (
                    <div className={styles.modalOverlay}>
                        <div className={styles.modalContent}>
                            <div className={styles.modalIcon}>🎅</div>
                            <h2 className={styles.modalTitle}>Order Placed!</h2>
                            <p>Your Christmas hamper is on its way.</p>

                            <div className={styles.orderIdBox}>
                                Order ID: <br /> {generatedOrderId}
                            </div>

                            <div className={styles.modalActions}>
                                <Link href="/tracking">
                                    <button className="btn btn-primary" style={{ width: '100%' }}>Track Order</button>
                                </Link>
                                <Link href="/">
                                    <button className="btn btn-secondary" style={{ width: '100%', marginTop: '10px' }}>Back to Shop</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}

                {/* Only show comparison content if modal is NOT open, or keep it background. 
            Keeping it in background with a blur or overlay is nice.
            We already have an overlay. So we can keep rendering the form form behind.
        */}

                <div className={styles.summary}>
                    {/* We need to guard against items being empty if we cleared them.
              But if clearing items, the top check might fire.
              Actually, items ARE empty now.
              So we should render a "static" version or just hide this if success.
          */}
                    {!showSuccessModal && (
                        <>
                            <div className={styles.row}>
                                <span>Items ({items.length})</span>
                                <span>₹{totalPrice.toFixed(2)}</span>
                            </div>
                            <div className={styles.row}>
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className={`${styles.row} ${styles.total}`}>
                                <span>Total</span>
                                <span>₹{totalPrice.toFixed(2)}</span>
                            </div>
                        </>
                    )}
                    {showSuccessModal && <p>Order summary saved.</p>}
                </div>

                {!showSuccessModal && (
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Full Name</label>
                            <input required type="text" name="name" className={styles.input} onChange={handleChange} />
                        </div>

                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Email</label>
                            <input required type="email" name="email" className={styles.input} onChange={handleChange} />
                        </div>

                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Phone</label>
                            <input required type="tel" name="phone" className={styles.input} onChange={handleChange} />
                        </div>

                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Delivery Address</label>
                            <textarea required name="address" className={styles.input} rows="3" onChange={handleChange}></textarea>
                        </div>

                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Preferred Delivery Date</label>
                            <input required type="date" name="date" className={styles.input} onChange={handleChange} />
                        </div>

                        <button type="submit" disabled={isSubmitting} className={styles.submitBtn}>
                            {isSubmitting ? 'Processing...' : 'Place Order'}
                        </button>
                    </form>
                )}
            </main>
        </>
    );
}
