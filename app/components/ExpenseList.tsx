'use client';

import { useState, useEffect } from 'react';
import { Expense, CATEGORY_COLORS, Category } from '../lib/types';
import { getExpenses, deleteExpense } from '../lib/storage';

interface ExpenseListProps {
    onExpenseDeleted: () => void;
}

export default function ExpenseList({ onExpenseDeleted }: ExpenseListProps) {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const loadExpenses = () => {
        const all = getExpenses().sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        setExpenses(all.slice(0, 20)); // Show last 20
    };

    useEffect(() => {
        loadExpenses();
    }, []);

    useEffect(() => {
        const handler = () => loadExpenses();
        window.addEventListener('storage-updated', handler);
        return () => window.removeEventListener('storage-updated', handler);
    }, []);

    const handleDelete = (id: string) => {
        setDeletingId(id);
        setTimeout(() => {
            deleteExpense(id);
            setDeletingId(null);
            loadExpenses();
            onExpenseDeleted();
            window.dispatchEvent(new Event('storage-updated'));
        }, 300);
    };

    const formatDate = (dateStr: string) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    if (expenses.length === 0) {
        return (
            <div className="expense-list">
                <h2 className="section-title">
                    Recent Expenses
                </h2>
                <div className="empty-state">
                    <p>No expenses yet. Add your first one!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="expense-list">
            <h2 className="section-title">
                Recent Expenses
            </h2>
            <div className="expense-items">
                {expenses.map((exp) => (
                    <div
                        key={exp.id}
                        className={`expense-item ${deletingId === exp.id ? 'deleting' : ''}`}
                    >
                        <div className="expense-item-left">
                            <span
                                className="expense-category-dot"
                                style={{ backgroundColor: CATEGORY_COLORS[exp.category as Category] }}
                            />
                            <div className="expense-item-info">
                                <span className="expense-item-category">
                                    {exp.subCategory}
                                </span>
                                <span className="expense-item-date">{formatDate(exp.date)}</span>
                            </div>
                        </div>
                        <div className="expense-item-right">
                            <span className="expense-item-amount">
                                ₹{exp.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                            </span>
                            <button
                                className="delete-btn"
                                onClick={() => handleDelete(exp.id)}
                                title="Delete expense"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
