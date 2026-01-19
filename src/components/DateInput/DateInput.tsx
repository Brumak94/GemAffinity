import React, { useState } from 'react';
import styles from './DateInput.module.css';

interface DateInputProps {
    onSearch: (date: string) => void;
    isLoading: boolean;
}

const DateInput: React.FC<DateInputProps> = ({ onSearch, isLoading }) => {
    const [date, setDate] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!date) return;

        const selectedDate = new Date(date);
        const today = new Date();

        if (selectedDate > today) {
            setError('Дата рождения не может быть в будущем');
            return;
        }

        setError('');
        onSearch(date);
    };

    return (
        <form className={styles.container} onSubmit={handleSubmit}>
            <label htmlFor="birth-date" className={styles.label}>Введите дату рождения</label>
            <input
                id="birth-date"
                type="date"
                className={styles.input}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
            />
            {error && <p className={styles.error}>{error}</p>}
            <button className={styles.button} type="submit" disabled={isLoading || !date}>
                {isLoading ? 'Звезды говорят...' : 'Узнать свои камни'}
            </button>
        </form>
    );
};

export default DateInput;
