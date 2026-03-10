'use client';

import { useState } from 'react';
import { CATEGORIES, SUB_CATEGORIES, CATEGORY_ICONS, Category } from '../lib/types';
import { addExpense } from '../lib/storage';

interface ExpenseFormProps {
    onExpenseAdded: () => void;
}

export default function ExpenseForm({ onExpenseAdded }: ExpenseFormProps) {
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState<Category>('Food & Drinks');
    const [subCategory, setSubCategory] = useState(SUB_CATEGORIES['Food & Drinks'][0]);
    const [useCustomDate, setUseCustomDate] = useState(false);
    const [customDate, setCustomDate] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const today = new Date().toISOString().split('T')[0];

    const handleCategoryChange = (cat: Category) => {
        setCategory(cat);
        setSubCategory(SUB_CATEGORIES[cat][0]);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const parsedAmount = parseFloat(amount);
        if (isNaN(parsedAmount) || parsedAmount <= 0) return;

        setIsSubmitting(true);

        const date = useCustomDate ? customDate : today;
        if (!date) {
            setIsSubmitting(false);
            return;
        }

        addExpense({
            amount: parsedAmount,
            category,
            subCategory,
            date,
        });

        // Reset
        setAmount('');
        setCategory('Food & Drinks');
        setSubCategory(SUB_CATEGORIES['Food & Drinks'][0]);
        setUseCustomDate(false);
        setCustomDate('');

        setTimeout(() => {
            setIsSubmitting(false);
            setShowSuccess(true);
            onExpenseAdded();
            setTimeout(() => setShowSuccess(false), 2000);
        }, 300);
    };

    return (
        <form onSubmit={handleSubmit} className="expense-form">
            <h2 className="section-title">
                Add Expense
            </h2>

            {/* Amount */}
            <div className="form-group">
                <label className="form-label">Amount (₹)</label>
                <div className="amount-input-wrapper">
                    <span className="currency-symbol">₹</span>
                    <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="form-input amount-input"
                        required
                    />
                </div>
            </div>

            {/* Category */}
            <div className="form-group">
                <label className="form-label">Category</label>
                <div className="category-grid">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            className={`category-chip ${category === cat ? 'active' : ''}`}
                            onClick={() => handleCategoryChange(cat)}
                        >
                            <span className="chip-icon">{CATEGORY_ICONS[cat]}</span>
                            <span className="chip-label">{cat}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Sub-category */}
            <div className="form-group">
                <label className="form-label">Sub-category</label>
                <select
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    className="form-input form-select"
                >
                    {SUB_CATEGORIES[category].map((sub) => (
                        <option key={sub} value={sub}>
                            {sub}
                        </option>
                    ))}
                </select>
            </div>

            {/* Date toggle */}
            <div className="form-group">
                <label className="form-label">Date</label>
                <div className="date-toggle-wrapper">
                    <div className="toggle-container">
                        <button
                            type="button"
                            className={`toggle-btn ${!useCustomDate ? 'active' : ''}`}
                            onClick={() => setUseCustomDate(false)}
                        >
                            Today
                        </button>
                        <button
                            type="button"
                            className={`toggle-btn ${useCustomDate ? 'active' : ''}`}
                            onClick={() => setUseCustomDate(true)}
                        >
                            Custom Date
                        </button>
                    </div>
                    {useCustomDate && (
                        <input
                            type="date"
                            value={customDate}
                            onChange={(e) => setCustomDate(e.target.value)}
                            max={today}
                            className="form-input date-input"
                            required
                        />
                    )}
                    {!useCustomDate && (
                        <p className="date-display">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    )}
                </div>
            </div>

            {/* Submit */}
            <button
                type="submit"
                className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
                disabled={isSubmitting}
            >
                {isSubmitting ? (
                    <span className="spinner" />
                ) : (
                    <>
                        <span>Add Expense</span>
                        <span className="btn-arrow">→</span>
                    </>
                )}
            </button>

            {/* Success toast */}
            {showSuccess && (
                <div className="success-toast">
                    ✅ Expense added successfully!
                </div>
            )}
        </form>
    );
}
