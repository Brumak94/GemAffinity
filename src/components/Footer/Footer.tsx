import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
    return (
        <footer className={styles.footer}>
            <p className={styles.copy}>&copy; {new Date().getFullYear()} GemAffinity Premium Collection.</p>
            <div className={styles.links}>
                <a href="#" className={styles.link}>Политика конфиденциальности</a>
                <a href="#" className={styles.link}>Условия использования</a>
            </div>
        </footer>
    );
};

export default Footer;
