import { Expense } from './types';

const STORAGE_KEY = 'expense_tracker_data';

export function getExpenses(): Expense[] {
    if (typeof window === 'undefined') return [];
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

export function saveExpenses(expenses: Expense[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function addExpense(expense: Omit<Expense, 'id' | 'createdAt'>): Expense {
    const expenses = getExpenses();
    const newExpense: Expense = {
        ...expense,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
    };
    expenses.push(newExpense);
    saveExpenses(expenses);
    return newExpense;
}

export function deleteExpense(id: string): void {
    const expenses = getExpenses().filter((e) => e.id !== id);
    saveExpenses(expenses);
}

export function getExpensesByMonth(year: number, month: number): Expense[] {
    return getExpenses().filter((e) => {
        const d = new Date(e.date);
        return d.getFullYear() === year && d.getMonth() === month;
    });
}

export function getMonthlyTotal(year: number, month: number): number {
    return getExpensesByMonth(year, month).reduce((sum, e) => sum + e.amount, 0);
}

export function getCategoryTotals(
    expenses: Expense[]
): { category: string; total: number; count: number }[] {
    const map = new Map<string, { total: number; count: number }>();
    expenses.forEach((e) => {
        const existing = map.get(e.category) || { total: 0, count: 0 };
        map.set(e.category, {
            total: existing.total + e.amount,
            count: existing.count + 1,
        });
    });
    return Array.from(map.entries())
        .map(([category, { total, count }]) => ({ category, total, count }))
        .sort((a, b) => b.total - a.total);
}

export function getSubCategoryTotals(
    expenses: Expense[]
): { category: string; subCategory: string; total: number; count: number }[] {
    const map = new Map<string, { total: number; count: number }>();
    expenses.forEach((e) => {
        const key = `${e.category}|||${e.subCategory}`;
        const existing = map.get(key) || { total: 0, count: 0 };
        map.set(key, {
            total: existing.total + e.amount,
            count: existing.count + 1,
        });
    });
    return Array.from(map.entries())
        .map(([key, { total, count }]) => {
            const [category, subCategory] = key.split('|||');
            return { category, subCategory, total, count };
        })
        .sort((a, b) => b.total - a.total);
}
