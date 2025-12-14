import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <h1 className={styles.title}>The Magic of Giving</h1>
                <p className={styles.subtitle}>Handpicked Christmas hampers for your unforgettable moments.</p>
                <Link href="#products">
                    <button className={styles.cta}>Shop Hampers</button>
                </Link>
            </div>
        </section>
    );
}
