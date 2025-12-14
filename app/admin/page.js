"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';

export default function Admin() {
    const router = useRouter();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check auth
        const isAuthenticated = localStorage.getItem('adminToken') === 'true';
        if (!isAuthenticated) {
            router.push('/admin/login');
            return;
        }

        // Load orders
        const storedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
        setOrders(storedOrders);
        setLoading(false);
    }, [router]);

    const updateStatus = (id, newStatus) => {
        const updatedOrders = orders.map(o =>
            o.id === id ? { ...o, status: newStatus } : o
        );
        setOrders(updatedOrders);
        localStorage.setItem('orders', JSON.stringify(updatedOrders));
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        router.push('/admin/login');
    };

    if (loading) {
        return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading admin panel...</div>;
    }

    return (
        <>
            <Header />
            <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)' }}>Order Management</h1>
                    <button onClick={handleLogout} className="btn-secondary" style={{ padding: '0.5rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Logout
                    </button>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #ddd', textAlign: 'left' }}>
                            <th style={{ padding: '1rem' }}>Order ID</th>
                            <th style={{ padding: '1rem' }}>Customer</th>
                            <th style={{ padding: '1rem' }}>Date</th>
                            <th style={{ padding: '1rem' }}>Total</th>
                            <th style={{ padding: '1rem' }}>Status</th>
                            <th style={{ padding: '1rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>No orders found yet.</td>
                            </tr>
                        ) : (
                            orders.map(order => (
                                <tr key={order.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '1rem' }}>{order.id}</td>
                                    <td style={{ padding: '1rem' }}>
                                        {order.customer.name}<br />
                                        <span style={{ fontSize: '0.8rem', color: '#666' }}>{order.customer.email}</span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td style={{ padding: '1rem' }}>₹{order.total.toFixed(2)}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>{order.status}</span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <select
                                            value={order.status}
                                            onChange={(e) => updateStatus(order.id, e.target.value)}
                                            style={{ padding: '0.5rem' }}
                                        >
                                            <option value="Ordered">Ordered</option>
                                            <option value="Confirmed">Confirmed</option>
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                        </select>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </main>
        </>
    );
}
