import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <p>&copy; 2025 Santa's Hampers. Spread the Joy!</p>
            <div style={{ marginTop: '1rem' }}>
                <Link href="/admin" className={styles.link}>Admin Login</Link>
            </div>
        </footer>
    );
}
