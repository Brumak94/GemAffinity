import type { UserResults, Stone } from '../../utils/types';
import StoneCard from '../StoneCard';
import styles from './Results.module.css';

interface ResultsProps {
    results: UserResults;
    onReset: () => void;
    onImageClick: (url: string, name: string) => void;
    onAddToCart: (stone: Stone) => void;
}

const Results: React.FC<ResultsProps> = ({ results, onReset, onImageClick, onAddToCart }) => {
    const handleShare = () => {
        const text = `Мои мистические камни: ${results.stones.guardian.name}, ${results.stones.destiny.name}, ${results.stones.totem.name}. Узнай свои на GemAffinity!`;
        navigator.clipboard.writeText(text);
        alert('Описание камней скопировано в буфер обмена!');
    };

    return (
        <div className={styles.results}>
            <div className={styles.grid}>
                <StoneCard stone={results.stones.totem} index={0} onImageClick={onImageClick} onAddToCart={onAddToCart} />
                <StoneCard stone={results.stones.guardian} index={1} onImageClick={onImageClick} onAddToCart={onAddToCart} />
                <StoneCard stone={results.stones.destiny} index={2} onImageClick={onImageClick} onAddToCart={onAddToCart} />
            </div>

            <div className={styles.actions}>
                <button className={styles.shareBtn} onClick={handleShare}>
                    Поделиться результатом
                </button>
                <button className={styles.resetBtn} onClick={onReset}>
                    Подобрать другие
                </button>
            </div>
        </div>
    );
};

export default Results;
