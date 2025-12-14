"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import styles from './page.module.css';

export default function ResetPassword() {
    const router = useRouter();
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (newPassword.length < 4) {
            setError('Password must be at least 4 characters');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Save new password
        if (typeof window !== 'undefined') {
            localStorage.setItem('adminPassword', newPassword);
            // Reset auth token so they have to login again
            localStorage.removeItem('adminToken');
        }

        setMessage('Password reset successful! Redirecting to login...');
        setTimeout(() => {
            router.push('/admin/login');
        }, 2000);
    };

    if (message) {
        return (
            <>
                <Header />
                <main className={styles.container}>
                    <div className={styles.card}>
                        <h1 className={styles.title}>Success!</h1>
                        <p className={styles.success}>{message}</p>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Header />
            <main className={styles.container}>
                <div className={styles.card}>
                    <h1 className={styles.title}>Set New Password</h1>
                    {error && <p className={styles.error}>{error}</p>}
                    <form onSubmit={handleSubmit}>
                        <input
                            type="password"
                            placeholder="New Password"
                            className={styles.input}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            className={styles.input}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                        <button type="submit" className={styles.button}>Reset Password</button>
                    </form>
                </div>
            </main>
        </>
    );
}
