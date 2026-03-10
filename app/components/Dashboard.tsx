'use client';

import { useState, useEffect } from 'react';
import { Expense, CATEGORY_COLORS, Category } from '../lib/types';
import { getExpensesByMonth, getCategoryTotals, getSubCategoryTotals } from '../lib/storage';

export default function Dashboard() {
    const [year, setYear] = useState(new Date().getFullYear());
    const [month, setMonth] = useState(new Date().getMonth());
    const [expenses, setExpenses] = useState<Expense[]>([]);

    useEffect(() => {
        setExpenses(getExpensesByMonth(year, month));
    }, [year, month]);

    // Re-fetch when storage changes
    useEffect(() => {
        const handler = () => setExpenses(getExpensesByMonth(year, month));
        window.addEventListener('storage-updated', handler);
        return () => window.removeEventListener('storage-updated', handler);
    }, [year, month]);

    const total = expenses.reduce((s, e) => s + e.amount, 0);
    const categoryTotals = getCategoryTotals(expenses);
    const subCategoryTotals = getSubCategoryTotals(expenses);
    const maxCategoryTotal = categoryTotals.length > 0 ? categoryTotals[0].total : 1;

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
    ];

    const goToPrevMonth = () => {
        if (month === 0) {
            setMonth(11);
            setYear(year - 1);
        } else {
            setMonth(month - 1);
        }
    };

    const goToNextMonth = () => {
        const now = new Date();
        if (year === now.getFullYear() && month === now.getMonth()) return;
        if (month === 11) {
            setMonth(0);
            setYear(year + 1);
        } else {
            setMonth(month + 1);
        }
    };

    const isCurrentMonth = year === new Date().getFullYear() && month === new Date().getMonth();

    return (
        <div className="dashboard">
            <h2 className="section-title">
                Dashboard
            </h2>

            {/* Month Selector */}
            <div className="month-selector">
                <button className="month-nav-btn" onClick={goToPrevMonth}>‹</button>
                <span className="month-label">{monthNames[month]} {year}</span>
                <button
                    className={`month-nav-btn ${isCurrentMonth ? 'disabled' : ''}`}
                    onClick={goToNextMonth}
                    disabled={isCurrentMonth}
                >
                    ›
                </button>
            </div>

            {/* Total Card */}
            <div className="total-card">
                <p className="total-label">Total Spent</p>
                <p className="total-amount">₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                <p className="total-count">{expenses.length} transaction{expenses.length !== 1 ? 's' : ''}</p>
            </div>

            {expenses.length === 0 ? (
                <div className="empty-state">
                    <p>No expenses recorded for this month</p>
                </div>
            ) : (
                <>
                    {/* Category Breakdown */}
                    <div className="breakdown-section">
                        <h3 className="breakdown-title">Category Breakdown</h3>
                        <div className="category-bars">
                            {categoryTotals.map(({ category, total: catTotal, count }) => (
                                <div key={category} className="category-bar-item">
                                    <div className="bar-header">
                                        <span className="bar-category">
                                            {category}
                                        </span>
                                        <span className="bar-amount">
                                            ₹{catTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                            <span className="bar-count">({count})</span>
                                        </span>
                                    </div>
                                    <div className="bar-track">
                                        <div
                                            className="bar-fill"
                                            style={{
                                                width: `${(catTotal / maxCategoryTotal) * 100}%`,
                                                backgroundColor: CATEGORY_COLORS[category as Category],
                                            }}
                                        />
                                    </div>
                                    <span className="bar-percent">
                                        {((catTotal / total) * 100).toFixed(1)}%
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sub-category Table */}
                    <div className="breakdown-section">
                        <h3 className="breakdown-title">Sub-category Details</h3>
                        <div className="subcategory-table-wrapper">
                            <table className="subcategory-table">
                                <thead>
                                    <tr>
                                        <th>Category</th>
                                        <th>Sub-category</th>
                                        <th>Count</th>
                                        <th>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {subCategoryTotals.map(({ category, subCategory, total: subTotal, count }) => (
                                        <tr key={`${category}-${subCategory}`}>
                                            <td>
                                                <span className="table-category-badge" style={{ backgroundColor: CATEGORY_COLORS[category as Category] + '22', color: CATEGORY_COLORS[category as Category] }}>
                                                    {category}
                                                </span>
                                            </td>
                                            <td>{subCategory}</td>
                                            <td>{count}</td>
                                            <td className="table-amount">₹{subTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
