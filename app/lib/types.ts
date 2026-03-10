export interface Expense {
    id: string;
    amount: number;
    category: Category;
    subCategory: string;
    date: string; // ISO date string (YYYY-MM-DD)
    createdAt: string; // ISO datetime string
}

export type Category =
    | 'Food & Drinks'
    | 'Transport'
    | 'Shopping'
    | 'Bills & Utilities'
    | 'Entertainment'
    | 'Health'
    | 'Other';

export const CATEGORIES: Category[] = [
    'Food & Drinks',
    'Transport',
    'Shopping',
    'Bills & Utilities',
    'Entertainment',
    'Health',
    'Other',
];

export const SUB_CATEGORIES: Record<Category, string[]> = {
    'Food & Drinks': ['Tea', 'Coffee', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Beverages', 'Other'],
    'Transport': ['Fuel', 'Cab/Taxi', 'Bus', 'Train', 'Parking', 'Maintenance', 'Other'],
    'Shopping': ['Clothes', 'Electronics', 'Groceries', 'Home & Kitchen', 'Personal Care', 'Other'],
    'Bills & Utilities': ['Electricity', 'Water', 'Internet', 'Phone', 'Rent', 'Gas', 'Other'],
    'Entertainment': ['Movies', 'OTT/Streaming', 'Games', 'Events', 'Books', 'Other'],
    'Health': ['Medicine', 'Doctor', 'Gym', 'Insurance', 'Other'],
    'Other': ['Gifts', 'Donations', 'Education', 'Miscellaneous'],
};

export const CATEGORY_COLORS: Record<Category, string> = {
    'Food & Drinks': '#f97316',
    'Transport': '#3b82f6',
    'Shopping': '#a855f7',
    'Bills & Utilities': '#eab308',
    'Entertainment': '#ec4899',
    'Health': '#22c55e',
    'Other': '#6b7280',
};

export const CATEGORY_ICONS: Record<Category, string> = {
    'Food & Drinks': '🍽️',
    'Transport': '🚗',
    'Shopping': '🛍️',
    'Bills & Utilities': '📄',
    'Entertainment': '🎬',
    'Health': '💊',
    'Other': '📦',
};
