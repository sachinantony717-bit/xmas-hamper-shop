import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';

export default function ProductGrid({ hampers }) {
    return (
        <div className={styles.grid}>
            {hampers.map(hamper => (
                <ProductCard key={hamper.id} hamper={hamper} />
            ))}
        </div>
    );
}
