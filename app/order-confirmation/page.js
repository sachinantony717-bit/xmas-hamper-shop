"use client";

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import Header from '@/components/Header';

function ConfirmationContent() {
    const searchParams = useSearchParams();
    let id = searchParams.get('id');

    // Fallback: If ID is missing, try to get the most recent order from localStorage
    // (This handles cases where router push params might get lost or direct navigation)
    if (!id && typeof window !== 'undefined') {
        try {
            const storedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
            if (storedOrders.length > 0) {
                // Assuming the first one is the latest because we prepend new orders
                id = storedOrders[0].id;
            }
        } catch (e) {
            console.error("Failed to load orders backup", e);
        }
    }

    return (
        <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>Order Confirmed!</h1>
            <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
                Thank you for your order. Your Order ID is: <br />
                <strong style={{ fontSize: '1.5rem', color: 'var(--color-text)' }}>{id}</strong>
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link href="/tracking">
                    <button className="btn btn-primary">Track Order</button>
                </Link>
                <Link href="/">
                    <button className="btn btn-secondary">Continue Shopping</button>
                </Link>
            </div>
        </div>
    );
}

export default function OrderConfirmation() {
    return (
        <>
            <Header />
            <main className="container">
                <Suspense fallback={<div>Loading...</div>}>
                    <ConfirmationContent />
                </Suspense>
            </main>
        </>
    );
}
