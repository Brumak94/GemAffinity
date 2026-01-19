import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DateInput from './DateInput';

describe('DateInput', () => {
    it('renders input and button', () => {
        render(<DateInput onSearch={vi.fn()} isLoading={false} />);
        expect(screen.getByLabelText(/введите дату рождения/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /узнать свои камни/i })).toBeInTheDocument();
    });

    it('calls onSearch when valid date is submitted', () => {
        const onSearch = vi.fn();
        render(<DateInput onSearch={onSearch} isLoading={false} />);

        const input = screen.getByLabelText(/введите дату рождения/i);
        fireEvent.change(input, { target: { value: '1990-01-01' } });

        const button = screen.getByRole('button', { name: /узнать свои камни/i });
        fireEvent.click(button);

        expect(onSearch).toHaveBeenCalledWith('1990-01-01');
    });

    it('shows error for future date', () => {
        render(<DateInput onSearch={vi.fn()} isLoading={false} />);

        const input = screen.getByLabelText(/введите дату рождения/i);
        // Set a future date
        fireEvent.change(input, { target: { value: '2099-01-01' } });

        const button = screen.getByRole('button', { name: /узнать свои камни/i });
        fireEvent.click(button);

        expect(screen.getByText(/дата рождения не может быть в будущем/i)).toBeInTheDocument();
    });

    it('disables button when loading', () => {
        render(<DateInput onSearch={vi.fn()} isLoading={true} />);
        const button = screen.getByRole('button', { name: /звезды говорят.../i });
        expect(button).toBeDisabled();
    });
});
