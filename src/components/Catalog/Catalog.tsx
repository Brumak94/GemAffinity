import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { getAllStones } from '../../utils/allStones';
import type { Stone } from '../../utils/types';
import styles from './Catalog.module.css';

interface CatalogProps {
    onImageClick: (url: string, name: string) => void;
    onAddToCart: (stone: Stone) => void;
}

const Catalog: React.FC<CatalogProps> = ({ onImageClick, onAddToCart }) => {
    const stones = getAllStones();
    const scrollRef = useRef<HTMLDivElement>(null);
    const targetScroll = useRef(0);
    const currentScroll = useRef(0);

    React.useEffect(() => {
        let isMoving = true;
        const smoothScroll = () => {
            if (!isMoving) return;
            if (scrollRef.current) {
                // Реализация плавности хода (LERP): постепенно приближаем текущую позицию к целевой
                // 0.1 — коэффициент инерции: чем меньше, тем плавнее и медленнее движение
                currentScroll.current += (targetScroll.current - currentScroll.current) * 0.1;
                scrollRef.current.scrollLeft = currentScroll.current;
            }
            requestAnimationFrame(smoothScroll);
        };
        requestAnimationFrame(smoothScroll);
        return () => { isMoving = false; };
    }, []);

    const handleWheel = (e: React.WheelEvent) => {
        if (scrollRef.current) {
            targetScroll.current = Math.max(0, Math.min(
                targetScroll.current + e.deltaY * 1.5,
                scrollRef.current.scrollWidth - scrollRef.current.clientWidth
            ));
        }
    };

    return (
        <motion.div
            className={styles.catalog}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className={styles.instructions}> Используйте прокрутку для навигации &rarr; </div>
            <div
                className={styles.scrollContainer}
                ref={scrollRef}
                onWheel={handleWheel}
            >
                <div className={styles.horizontalGrid}>
                    {stones.map((stone) => (
                        <motion.div
                            key={stone.id}
                            className={styles.card}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <div
                                className={styles.imageContainer}
                                onClick={() => onImageClick(stone.imageUrl, stone.name)}
                            >
                                <img src={stone.imageUrl} alt={stone.name} className={styles.image} />
                            </div>
                            <h3 className={styles.name}>{stone.name}</h3>
                            <p className={styles.description}>{stone.description}</p>
                            <div className={styles.properties}>
                                <span className={styles.propLabel}>Свойства:</span>
                                <span className={styles.propValue}>{stone.properties}</span>
                            </div>
                            <button
                                className={styles.buyBtn}
                                onClick={() => onAddToCart(stone)}
                            >
                                Купить сейчас
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className={styles.instructions}> Используйте прокрутку для навигации &rarr; </div>
        </motion.div>
    );
};

export default Catalog;
