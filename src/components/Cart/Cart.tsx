import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Stone } from '../../utils/types';
import styles from './Cart.module.css';

interface CartProps {
    isOpen: boolean;
    onClose: () => void;
    items: Stone[];
    onRemove: (id: string) => void;
    onClear: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onRemove, onClear }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className={styles.backdrop}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />
                    <motion.div
                        className={styles.cartPanel}
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    >
                        <div className={styles.header}>
                            <h2>Ваша корзина</h2>
                            <div className={styles.headerActions}>
                                {items.length > 0 && (
                                    <button className={styles.clearBtn} onClick={onClear}>Очистить всё</button>
                                )}
                                <button className={styles.closeBtn} onClick={onClose}>&times;</button>
                            </div>
                        </div>

                        <div className={styles.itemList}>
                            {items.length === 0 ? (
                                <p className={styles.emptyMsg}>Корзина пуста</p>
                            ) : (
                                items.map((item, index) => (
                                    <motion.div
                                        key={`${item.id}-${index}`}
                                        className={styles.cartItem}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        <img src={item.imageUrl} alt={item.name} className={styles.itemImg} />
                                        <div className={styles.itemInfo}>
                                            <h4 className={styles.itemName}>{item.name}</h4>
                                            <p className={styles.itemCategory}>{item.category}</p>
                                        </div>
                                        <button
                                            className={styles.removeBtn}
                                            onClick={() => onRemove(item.id)}
                                        >
                                            Удалить
                                        </button>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className={styles.footer}>
                                <button className={styles.checkoutBtn}>Оформить заказ</button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Cart;
