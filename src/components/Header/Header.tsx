import { motion } from 'framer-motion';
import styles from './Header.module.css';

interface HeaderProps {
    isCollapsed?: boolean;
    onLogoClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ isCollapsed, onLogoClick }) => {
    return (
        <motion.header
            className={styles.header}
            initial={false}
            animate={{
                paddingTop: isCollapsed ? '0.5rem' : '2.2rem',
                paddingBottom: isCollapsed ? '0.5rem' : '1rem',
            }}
            transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
            <motion.h1
                className={styles.title}
                initial={false}
                animate={{
                    fontSize: isCollapsed ? '1.8rem' : '3.5rem',
                    marginBottom: isCollapsed ? '0rem' : '0.5rem'
                }}
                transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
                onClick={onLogoClick}
                style={{ cursor: onLogoClick ? 'pointer' : 'default' }}
            >
                GemAffinity
            </motion.h1>

            <motion.div
                className={styles.divider}
                initial={false}
                animate={{
                    margin: isCollapsed ? '0.3rem auto' : '1.5rem auto',
                    opacity: isCollapsed ? 0 : 0.5,
                    height: isCollapsed ? 0 : 1
                }}
            />

            <motion.p
                className={styles.subtitle}
                initial={false}
                animate={{
                    fontSize: isCollapsed ? '0.7rem' : '1.1rem',
                    opacity: isCollapsed ? 0.8 : 1,
                    letterSpacing: isCollapsed ? '2px' : '4px',
                    height: isCollapsed ? 'auto' : 'auto'
                }}
            >
                Персональная магия камней
            </motion.p>
        </motion.header>
    );
};

export default Header;
