import type { UserResults } from './types';

const STORAGE_KEY = 'gem_affinity_results';

export const saveResults = (results: UserResults): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
};

export const getSavedResults = (): UserResults | null => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
};

export const clearResults = (): void => {
    localStorage.removeItem(STORAGE_KEY);
};
