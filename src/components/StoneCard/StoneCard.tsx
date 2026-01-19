import React from 'react';
import { motion } from 'framer-motion';
import type { Stone } from '../../utils/types';
import styles from './StoneCard.module.css';

interface StoneCardProps {
    stone: Stone;
    index: number;
    onImageClick?: (url: string, name: string) => void;
    onAddToCart?: (stone: Stone) => void;
}

const StoneCard: React.FC<Omit<StoneCardProps, 'index'>> = ({ stone, onImageClick, onAddToCart }) => {
    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            <div
                className={styles.imageWrapper}
                onClick={() => onImageClick?.(stone.imageUrl, stone.name)}
                style={{ cursor: onImageClick ? 'zoom-in' : 'default' }}
            >
                <img src={stone.imageUrl} alt={stone.name} className={styles.image} />
            </div>
            <div className={styles.content}>
                <span className={styles.category}>{stone.category}</span>
                <h3 className={styles.title}>{stone.name}</h3>
                <div className={styles.properties}>
                    <span style={{ backgroundColor: stone.color, width: 12, height: 12, borderRadius: '50%' }} />
                    {stone.properties}
                </div>
                <p className={styles.description}>{stone.description}</p>
                <button
                    className={styles.button}
                    onClick={() => onAddToCart?.(stone)}
                >
                    Купить сейчас
                </button>
            </div>
        </motion.div>
    );
};

export default StoneCard;
