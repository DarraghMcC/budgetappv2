import type { Balance, Category, Transaction } from '../types';

export const PERSONAL_ACCOUNT = 'Darragh Personal';
// Tracked as running debts (Personal due) as well as excluded from spend calculations.
export const PERSONAL_CATEGORIES = ['Darragh Personal', 'Vicky Personal'];

// Categories excluded from spend calculations without being tracked as a personal debt
// (e.g. "Transfers" — moving money between accounts isn't spending). To exclude a
// category this way, set its `excluded` column to TRUE in the categories sheet.
export function getExcludedCategoryNames(categories: Category[]): Set<string> {
  const names = PERSONAL_CATEGORIES.map((c) => c.toLowerCase());
  for (const cat of categories) {
    if (cat.excluded) names.push(cat.name.toLowerCase());
  }
  return new Set(names);
}

export function filterBudgetTransactions(
  transactions: Transaction[],
  balances: Balance[],
  categories: Category[],
  month: { year: number; month: number }, // month is 1-based
): Transaction[] {
  const personalId = balances.find((b) => b.account.toLowerCase() === PERSONAL_ACCOUNT.toLowerCase())?.description;
  const excludedCatsLower = getExcludedCategoryNames(categories);
  return transactions.filter((tx) => {
    const [y, m] = tx.date.split('-').map(Number);
    return (
      y === month.year &&
      m === month.month &&
      tx.amount < 0 &&
      tx.account !== personalId &&
      !excludedCatsLower.has(tx.category.toLowerCase())
    );
  });
}
