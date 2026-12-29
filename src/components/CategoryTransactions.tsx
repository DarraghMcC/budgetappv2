import type { Balance, Category, Transaction } from '../types';
import { TransactionList } from './TransactionList';

interface Props {
  category: string;
  monthLabel: string;
  transactions: Transaction[];
  categories: Category[];
  balances: Balance[];
  onTap: (tx: Transaction) => void;
  onClose: () => void;
}

export function CategoryTransactions({ category, monthLabel, transactions, categories, balances, onTap, onClose }: Props) {
  const total = transactions.reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-slate-900">
      <header className="pt-safe-top flex shrink-0 items-center gap-3 border-b border-slate-700 px-4 py-3">
        <button onClick={onClose} className="text-sm text-slate-400 active:opacity-60">
          Back
        </button>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold">{category}</h2>
          <p className="text-xs text-slate-400">{monthLabel} · ${total.toFixed(2)}</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto pb-safe-bottom">
        {transactions.length === 0 ? (
          <p className="py-16 text-center text-sm text-slate-500">No transactions in this category this month.</p>
        ) : (
          <TransactionList transactions={transactions} categories={categories} balances={balances} onTap={onTap} />
        )}
      </div>
    </div>
  );
}
