"use client";

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import styles from './page.module.css';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setSubmitted(true);
        }
    };

    return (
        <>
            <Header />
            <main className={styles.container}>
                <div className={styles.card}>
                    <h1 className={styles.title}>Reset Password</h1>

                    {submitted ? (
                        <div className={styles.successMessage}>
                            <p><strong>Simulation Mode:</strong></p>
                            <p style={{ fontSize: '0.9rem', margin: '0.5rem 0' }}>
                                Since this is a demo running locally, we cannot send real emails.
                            </p>
                            <div style={{ background: 'white', padding: '1rem', border: '1px dashed #ccc', marginTop: '1rem', borderRadius: '4px' }}>
                                <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.5rem' }}>📧 Email to: {email}</p>
                                <p>Click here to reset:</p>
                                <Link href="/admin/reset-password" style={{ color: 'var(--color-primary)', textDecoration: 'underline', fontWeight: 'bold' }}>
                                    Reset Password Link
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <p className={styles.description}>Enter your registered email address to receive password reset instructions.</p>
                    )}

                    {!submitted && (
                        <form onSubmit={handleSubmit}>
                            <input
                                type="email"
                                placeholder="admin@example.com"
                                className={styles.input}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <button type="submit" className={styles.button}>Send Reset Link</button>
                        </form>
                    )}

                    <Link href="/admin/login" className={styles.backLink}>
                        ← Back to Login
                    </Link>
                </div>
            </main>
        </>
    );
}
