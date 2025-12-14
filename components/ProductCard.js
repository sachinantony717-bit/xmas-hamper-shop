import Link from 'next/link';
import Image from 'next/image';
import styles from './ProductCard.module.css';

export default function ProductCard({ hamper }) {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <img src={hamper.image} alt={hamper.name} className={styles.image} />
            </div>
            <div className={styles.content}>
                <h3 className={styles.title}>{hamper.name}</h3>
                <p className={styles.description}>{hamper.description}</p>
                <div className={styles.footer}>
                    <span className={styles.price}>₹{hamper.price}</span>
                    <Link href={`/hampers/${hamper.id}`}>
                        <button className={styles.button}>View Details</button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
