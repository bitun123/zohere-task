import { Transaction } from '../types';

export const CATEGORIES = [
  'Salary', 'Freelance', 'Investments', 'Food & Dining', 'Transportation',
  'Housing', 'Entertainment', 'Healthcare', 'Shopping', 'Utilities',
  'Travel', 'Education', 'Insurance', 'Subscriptions', 'Gifts',
];

export const mockTransactions: Transaction[] = [
  // January 2025
  { id: '1',  date: '2025-01-05', amount: 5500, category: 'Salary',         type: 'income',  description: 'Monthly salary' },
  { id: '2',  date: '2025-01-07', amount: 320,  category: 'Food & Dining',  type: 'expense', description: 'Grocery shopping' },
  { id: '3',  date: '2025-01-09', amount: 150,  category: 'Transportation', type: 'expense', description: 'Uber / metro passes' },
  { id: '4',  date: '2025-01-12', amount: 900,  category: 'Housing',        type: 'expense', description: 'Rent payment' },
  { id: '5',  date: '2025-01-15', amount: 800,  category: 'Freelance',      type: 'income',  description: 'Design project' },
  { id: '6',  date: '2025-01-18', amount: 65,   category: 'Subscriptions',  type: 'expense', description: 'Streaming services' },
  { id: '7',  date: '2025-01-20', amount: 200,  category: 'Entertainment',  type: 'expense', description: 'Concert tickets' },
  { id: '8',  date: '2025-01-22', amount: 85,   category: 'Healthcare',     type: 'expense', description: 'Pharmacy' },
  { id: '9',  date: '2025-01-25', amount: 120,  category: 'Utilities',      type: 'expense', description: 'Electricity bill' },
  { id: '10', date: '2025-01-28', amount: 350,  category: 'Shopping',       type: 'expense', description: 'Clothing & accessories' },

  // February 2025
  { id: '11', date: '2025-02-05', amount: 5500, category: 'Salary',         type: 'income',  description: 'Monthly salary' },
  { id: '12', date: '2025-02-08', amount: 280,  category: 'Food & Dining',  type: 'expense', description: 'Restaurants & takeout' },
  { id: '13', date: '2025-02-10', amount: 1200, category: 'Investments',    type: 'income',  description: 'Stock dividends' },
  { id: '14', date: '2025-02-12', amount: 900,  category: 'Housing',        type: 'expense', description: 'Rent payment' },
  { id: '15', date: '2025-02-14', amount: 110,  category: 'Gifts',          type: 'expense', description: "Valentine's day gifts" },
  { id: '16', date: '2025-02-18', amount: 65,   category: 'Subscriptions',  type: 'expense', description: 'Streaming services' },
  { id: '17', date: '2025-02-20', amount: 450,  category: 'Freelance',      type: 'income',  description: 'Web dev contract' },
  { id: '18', date: '2025-02-22', amount: 95,   category: 'Healthcare',     type: 'expense', description: 'Doctor co-pay' },
  { id: '19', date: '2025-02-25', amount: 130,  category: 'Utilities',      type: 'expense', description: 'Internet & phone' },
  { id: '20', date: '2025-02-27', amount: 180,  category: 'Transportation', type: 'expense', description: 'Car maintenance' },

  // March 2025
  { id: '21', date: '2025-03-05', amount: 5500, category: 'Salary',         type: 'income',  description: 'Monthly salary' },
  { id: '22', date: '2025-03-07', amount: 300,  category: 'Food & Dining',  type: 'expense', description: 'Grocery & dining' },
  { id: '23', date: '2025-03-10', amount: 900,  category: 'Housing',        type: 'expense', description: 'Rent payment' },
  { id: '24', date: '2025-03-12', amount: 600,  category: 'Travel',         type: 'expense', description: 'Weekend trip' },
  { id: '25', date: '2025-03-15', amount: 950,  category: 'Freelance',      type: 'income',  description: 'Branding project' },
  { id: '26', date: '2025-03-18', amount: 65,   category: 'Subscriptions',  type: 'expense', description: 'Streaming services' },
  { id: '27', date: '2025-03-20', amount: 400,  category: 'Education',      type: 'expense', description: 'Online course' },
  { id: '28', date: '2025-03-22', amount: 110,  category: 'Shopping',       type: 'expense', description: 'Tech accessories' },
  { id: '29', date: '2025-03-25', amount: 120,  category: 'Utilities',      type: 'expense', description: 'Electricity & water' },
  { id: '30', date: '2025-03-28', amount: 500,  category: 'Investments',    type: 'income',  description: 'Crypto realization' },

  // April 2025
  { id: '31', date: '2025-04-05', amount: 5500, category: 'Salary',         type: 'income',  description: 'Monthly salary' },
  { id: '32', date: '2025-04-08', amount: 340,  category: 'Food & Dining',  type: 'expense', description: 'Grocery & restaurants' },
  { id: '33', date: '2025-04-10', amount: 900,  category: 'Housing',        type: 'expense', description: 'Rent payment' },
  { id: '34', date: '2025-04-13', amount: 200,  category: 'Insurance',      type: 'expense', description: 'Health insurance premium' },
  { id: '35', date: '2025-04-15', amount: 700,  category: 'Freelance',      type: 'income',  description: 'UI/UX consulting' },
  { id: '36', date: '2025-04-18', amount: 65,   category: 'Subscriptions',  type: 'expense', description: 'Streaming services' },
  { id: '37', date: '2025-04-20', amount: 250,  category: 'Entertainment',  type: 'expense', description: 'Gaming / hobbies' },
  { id: '38', date: '2025-04-22', amount: 80,   category: 'Transportation', type: 'expense', description: 'Gas & parking' },
  { id: '39', date: '2025-04-25', amount: 115,  category: 'Utilities',      type: 'expense', description: 'Bills' },
  { id: '40', date: '2025-04-28', amount: 280,  category: 'Shopping',       type: 'expense', description: 'Home goods' },

  // May 2025
  { id: '41', date: '2025-05-05', amount: 5500, category: 'Salary',         type: 'income',  description: 'Monthly salary' },
  { id: '42', date: '2025-05-08', amount: 295,  category: 'Food & Dining',  type: 'expense', description: 'Grocery & dining' },
  { id: '43', date: '2025-05-10', amount: 900,  category: 'Housing',        type: 'expense', description: 'Rent payment' },
  { id: '44', date: '2025-05-12', amount: 1500, category: 'Travel',         type: 'expense', description: 'International flight' },
  { id: '45', date: '2025-05-15', amount: 1100, category: 'Investments',    type: 'income',  description: 'Dividend payout' },
  { id: '46', date: '2025-05-18', amount: 65,   category: 'Subscriptions',  type: 'expense', description: 'Streaming services' },
  { id: '47', date: '2025-05-20', amount: 600,  category: 'Freelance',      type: 'income',  description: 'App development' },
  { id: '48', date: '2025-05-22', amount: 180,  category: 'Healthcare',     type: 'expense', description: 'Dental checkup' },
  { id: '49', date: '2025-05-25', amount: 130,  category: 'Utilities',      type: 'expense', description: 'Electricity & internet' },
  { id: '50', date: '2025-05-28', amount: 420,  category: 'Shopping',       type: 'expense', description: 'Summer wardrobe' },

  // June 2025
  { id: '51', date: '2025-06-05', amount: 5500, category: 'Salary',         type: 'income',  description: 'Monthly salary' },
  { id: '52', date: '2025-06-08', amount: 310,  category: 'Food & Dining',  type: 'expense', description: 'Grocery & dining out' },
  { id: '53', date: '2025-06-10', amount: 900,  category: 'Housing',        type: 'expense', description: 'Rent payment' },
  { id: '54', date: '2025-06-12', amount: 850,  category: 'Freelance',      type: 'income',  description: 'Logo design project' },
  { id: '55', date: '2025-06-15', amount: 165,  category: 'Entertainment',  type: 'expense', description: 'Sports events' },
  { id: '56', date: '2025-06-18', amount: 65,   category: 'Subscriptions',  type: 'expense', description: 'Streaming services' },
  { id: '57', date: '2025-06-20', amount: 90,   category: 'Transportation', type: 'expense', description: 'Fuel & transit' },
  { id: '58', date: '2025-06-22', amount: 200,  category: 'Education',      type: 'expense', description: 'Books & courses' },
  { id: '59', date: '2025-06-25', amount: 115,  category: 'Utilities',      type: 'expense', description: 'Monthly bills' },
  { id: '60', date: '2025-06-28', amount: 320,  category: 'Shopping',       type: 'expense', description: 'Electronics' },
];
