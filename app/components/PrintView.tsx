'use client';

import { useState, useEffect } from 'react';
import { Expense } from '../lib/types';
import { getExpensesByMonth, getCategoryTotals, getSubCategoryTotals } from '../lib/storage';

export default function PrintView() {
    const [year, setYear] = useState(new Date().getFullYear());
    const [month, setMonth] = useState(new Date().getMonth());
    const [expenses, setExpenses] = useState<Expense[]>([]);

    useEffect(() => {
        setExpenses(getExpensesByMonth(year, month));
    }, [year, month]);

    useEffect(() => {
        const handler = () => setExpenses(getExpensesByMonth(year, month));
        window.addEventListener('storage-updated', handler);
        return () => window.removeEventListener('storage-updated', handler);
    }, [year, month]);

    const total = expenses.reduce((s, e) => s + e.amount, 0);
    const categoryTotals = getCategoryTotals(expenses);
    const subCategoryTotals = getSubCategoryTotals(expenses);

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
    ];

    const handlePrint = () => {
        window.print();
    };

    // Generate year options
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

    return (
        <div className="print-view">
            <div className="no-print">
                <h2 className="section-title">
                    Monthly Report
                </h2>

                <div className="print-controls">
                    <select
                        value={month}
                        onChange={(e) => setMonth(parseInt(e.target.value))}
                        className="form-input form-select print-select"
                    >
                        {monthNames.map((m, i) => (
                            <option key={i} value={i}>{m}</option>
                        ))}
                    </select>
                    <select
                        value={year}
                        onChange={(e) => setYear(parseInt(e.target.value))}
                        className="form-input form-select print-select"
                    >
                        {years.map((y) => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>
                    <button className="print-btn" onClick={handlePrint}>
                        Print Report
                    </button>
                </div>
            </div>

            {/* Printable Content */}
            <div className="print-content" id="print-content">
                <div className="print-header">
                    <h1 className="print-title">Expense Report</h1>
                    <p className="print-period">{monthNames[month]} {year}</p>
                    <div className="print-total-block">
                        <span className="print-total-label">Total Expenses</span>
                        <span className="print-total-amount">₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                </div>

                {expenses.length === 0 ? (
                    <div className="empty-state">
                        <p>No expenses recorded for this month</p>
                    </div>
                ) : (
                    <>
                        {/* Category Summary */}
                        <h3 className="print-section-heading">Category Summary</h3>
                        <table className="print-table">
                            <thead>
                                <tr>
                                    <th>Category</th>
                                    <th>Transactions</th>
                                    <th>Total</th>
                                    <th>% of Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categoryTotals.map(({ category, total: catTotal, count }) => (
                                    <tr key={category}>
                                        <td>{category}</td>
                                        <td>{count}</td>
                                        <td>₹{catTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                                        <td>{((catTotal / total) * 100).toFixed(1)}%</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td><strong>Total</strong></td>
                                    <td><strong>{expenses.length}</strong></td>
                                    <td><strong>₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></td>
                                    <td><strong>100%</strong></td>
                                </tr>
                            </tfoot>
                        </table>

                        {/* Sub-category Breakdown */}
                        <h3 className="print-section-heading">Sub-category Breakdown</h3>
                        <table className="print-table">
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
                                        <td>{category}</td>
                                        <td>{subCategory}</td>
                                        <td>{count}</td>
                                        <td>₹{subTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Full Transaction List */}
                        <h3 className="print-section-heading">All Transactions</h3>
                        <table className="print-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Date</th>
                                    <th>Category</th>
                                    <th>Sub-category</th>
                                    <th>Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {expenses
                                    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                                    .map((exp, idx) => (
                                        <tr key={exp.id}>
                                            <td>{idx + 1}</td>
                                            <td>{new Date(exp.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td>
                                            <td>{exp.category}</td>
                                            <td>{exp.subCategory}</td>
                                            <td>₹{exp.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                                        </tr>
                                    ))}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td colSpan={4}><strong>Grand Total</strong></td>
                                    <td><strong>₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></td>
                                </tr>
                            </tfoot>
                        </table>
                    </>
                )}
            </div>
        </div>
    );
}
