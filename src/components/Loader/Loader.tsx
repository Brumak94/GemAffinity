import React from 'react';
import styles from './Loader.module.css';

const Loader: React.FC = () => {
    return (
        <div className={styles.overlay}>
            <div className={styles.spinner} />
            <p className={styles.text}>Рассчитываем вибрации...</p>
        </div>
    );
};

export default Loader;
