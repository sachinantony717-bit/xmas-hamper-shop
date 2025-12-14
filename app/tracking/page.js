"use client";

import { useState } from 'react';
import Header from '@/components/Header';
import styles from './page.module.css';

const STATUS_STEPS = [
    { status: 'Ordered', icon: '📝', label: 'Order Placed' },
    { status: 'Confirmed', icon: '💰', label: 'Payment Confirmed' },
    { status: 'Processing', icon: '🎁', label: 'Preparing Hamper' },
    { status: 'Shipped', icon: '🚚', label: 'Dispatched' },
    { status: 'Delivered', icon: '🏠', label: 'Delivered' }
];

export default function Tracking() {
    const [orderId, setOrderId] = useState('');
    const [order, setOrder] = useState(null);
    const [error, setError] = useState('');

    const handleTrack = () => {
        setError('');
        setOrder(null);

        if (!orderId) return;

        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const found = orders.find(o => o.id === orderId.trim());

        if (found) {
            setOrder(found);
        } else {
            setError('Order not found. Please check the ID.');
        }
    };

    const getCurrentStepIndex = (status) => {
        return STATUS_STEPS.findIndex(s => s.status === status);
    };

    return (
        <>
            <Header />
            <main className={styles.container}>
                <h1 className={styles.heading}>Track Your Order</h1>

                <div className={styles.searchBox}>
                    <input
                        type="text"
                        placeholder="Enter Order ID (e.g. ORD-X7...)"
                        className={styles.input}
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                    />
                    <button className={styles.trackBtn} onClick={handleTrack}>Track</button>
                </div>

                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

                {order && (
                    <div className={styles.result}>
                        <div style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid #eee' }}>
                            <h3>Order details</h3>
                            <p>Total: ₹{order.total.toFixed(2)}</p>
                            <p>ETA: {order.customer.date}</p>
                        </div>

                        <div className={styles.timeline}>
                            {STATUS_STEPS.map((step, index) => {
                                const currentIndex = getCurrentStepIndex(order.status);
                                // Simple logic: if step index <= current index, it's active/completed
                                // But usually we just show the current one as active. 
                                // Let's mark all previous as "done" or active.
                                const isActive = index <= currentIndex;

                                return (
                                    <div key={step.status} className={`${styles.statusItem} ${isActive ? styles.active : ''}`}>
                                        <div className={styles.statusIcon}>{step.icon}</div>
                                        <div>
                                            <div className={styles.statusLabel}>{step.label}</div>
                                            {index === currentIndex && <div className={styles.statusDate}>Current Status</div>}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </main>
        </>
    );
}
