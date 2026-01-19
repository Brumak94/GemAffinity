import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Results from './Results';
import type { UserResults } from '../../utils/types';

const mockResults: UserResults = {
    birthDate: '1990-01-01',
    stones: {
        guardian: { id: 'g1', name: 'Овен Камень', category: 'Guard', type: 'guardian', description: 'Desc', properties: 'Prop', imageUrl: 'url', color: '#000' },
        destiny: { id: 'd1', name: 'Судьба Камень', category: 'Dest', type: 'destiny', description: 'Desc', properties: 'Prop', imageUrl: 'url', color: '#000' },
        totem: { id: 't1', name: 'Тотем Камень', category: 'Totem', type: 'totem', description: 'Desc', properties: 'Prop', imageUrl: 'url', color: '#000' }
    }
};

describe('Results', () => {
    beforeEach(() => {
        // Mock clipboard API
        Object.assign(navigator, {
            clipboard: {
                writeText: vi.fn().mockImplementation(() => Promise.resolve()),
            },
        });
        // Mock window.alert
        vi.stubGlobal('alert', vi.fn());
    });

    it('renders all three stone cards', () => {
        render(
            <Results
                results={mockResults}
                onReset={vi.fn()}
                onImageClick={vi.fn()}
                onAddToCart={vi.fn()}
            />
        );

        expect(screen.getByText('Овен Камень')).toBeInTheDocument();
        expect(screen.getByText('Судьба Камень')).toBeInTheDocument();
        expect(screen.getByText('Тотем Камень')).toBeInTheDocument();
    });

    it('calls onReset when reset button is clicked', () => {
        const onReset = vi.fn();
        render(
            <Results
                results={mockResults}
                onReset={onReset}
                onImageClick={vi.fn()}
                onAddToCart={vi.fn()}
            />
        );

        fireEvent.click(screen.getByRole('button', { name: /подобрать другие/i }));
        expect(onReset).toHaveBeenCalled();
    });

    it('copies results to clipboard when share button is clicked', async () => {
        render(
            <Results
                results={mockResults}
                onReset={vi.fn()}
                onImageClick={vi.fn()}
                onAddToCart={vi.fn()}
            />
        );

        fireEvent.click(screen.getByRole('button', { name: /поделиться результатом/i }));

        expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
            expect.stringContaining('Овен Камень')
        );
        expect(window.alert).toHaveBeenCalledWith(expect.stringContaining('скопировано'));
    });
});
