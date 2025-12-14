"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import styles from './page.module.css';

export default function AdminLogin() {
    const router = useRouter();
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [currentPassword, setCurrentPassword] = useState('admin123'); // Default

    useEffect(() => {
        // Load custom password if set
        const savedPassword = localStorage.getItem('adminPassword');
        if (savedPassword) {
            setCurrentPassword(savedPassword);
        }
    }, []);

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === currentPassword) {
            if (typeof window !== 'undefined') {
                localStorage.setItem('adminToken', 'true');
            }
            router.push('/admin');
        } else {
            setError('Invalid password');
        }
    };

    return (
        <>
            <Header />
            <main className={styles.container}>
                <div className={styles.card}>
                    <h1 className={styles.title}>Admin Login</h1>
                    {error && <p className={styles.error}>{error}</p>}
                    <form onSubmit={handleLogin} className={styles.form}>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            className={styles.input}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button type="submit" className={styles.button}>Login</button>
                    </form>
                    <Link href="/admin/forgot-password" className={styles.forgotLink}>
                        Forgot Password?
                    </Link>
                </div>
            </main>
        </>
    );
}
