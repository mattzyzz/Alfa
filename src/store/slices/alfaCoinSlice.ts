import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AlfaCoinTransaction } from '@/types';

interface AlfaCoinState {
  balance: number;
  transactions: AlfaCoinTransaction[];
  monthlyEarnings: number;
  yearlyEarnings: number;
  top100Rank: number | null;
  loading: boolean;
  error: string | null;
}

const initialState: AlfaCoinState = {
  balance: 0,
  transactions: [],
  monthlyEarnings: 0,
  yearlyEarnings: 0,
  top100Rank: null,
  loading: false,
  error: null,
};

const alfaCoinSlice = createSlice({
  name: 'alfaCoin',
  initialState,
  reducers: {
    setBalance: (state, action: PayloadAction<number>) => {
      state.balance = action.payload;
    },
    addTransaction: (state, action: PayloadAction<AlfaCoinTransaction>) => {
      const transaction = action.payload;
      state.transactions.unshift(transaction);
      
      // Обновляем баланс
      if (transaction.type === 'earn') {
        state.balance += transaction.amount;
      } else {
        state.balance -= transaction.amount;
      }
      
      // Обновляем месячные и годовые заработки
      const now = new Date();
      const transactionDate = new Date(transaction.timestamp);
      
      if (transaction.type === 'earn') {
        // Месячные заработки
        if (
          transactionDate.getMonth() === now.getMonth() &&
          transactionDate.getFullYear() === now.getFullYear()
        ) {
          state.monthlyEarnings += transaction.amount;
        }
        
        // Годовые заработки
        if (transactionDate.getFullYear() === now.getFullYear()) {
          state.yearlyEarnings += transaction.amount;
        }
      }
    },
    setTransactions: (state, action: PayloadAction<AlfaCoinTransaction[]>) => {
      state.transactions = action.payload;
    },
    setMonthlyEarnings: (state, action: PayloadAction<number>) => {
      state.monthlyEarnings = action.payload;
    },
    setYearlyEarnings: (state, action: PayloadAction<number>) => {
      state.yearlyEarnings = action.payload;
    },
    setTop100Rank: (state, action: PayloadAction<number | null>) => {
      state.top100Rank = action.payload;
    },
    earnCoins: (state, action: PayloadAction<{ amount: number; source: AlfaCoinTransaction['source']; description: string }>) => {
      const { amount, source, description } = action.payload;
      const transaction: AlfaCoinTransaction = {
        id: Date.now().toString(),
        userId: 'current-user', // Будет заменено на реальный ID
        amount,
        type: 'earn',
        source,
        description,
        timestamp: new Date(),
      };
      
      alfaCoinSlice.caseReducers.addTransaction(state, { payload: transaction, type: 'alfaCoin/addTransaction' });
    },
    spendCoins: (state, action: PayloadAction<{ amount: number; description: string }>) => {
      const { amount, description } = action.payload;
      if (state.balance >= amount) {
        const transaction: AlfaCoinTransaction = {
          id: Date.now().toString(),
          userId: 'current-user', // Будет заменено на реальный ID
          amount,
          type: 'spend',
          source: 'purchase',
          description,
          timestamp: new Date(),
        };
        
        alfaCoinSlice.caseReducers.addTransaction(state, { payload: transaction, type: 'alfaCoin/addTransaction' });
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setBalance,
  addTransaction,
  setTransactions,
  setMonthlyEarnings,
  setYearlyEarnings,
  setTop100Rank,
  earnCoins,
  spendCoins,
  setLoading,
  setError,
} = alfaCoinSlice.actions;

export default alfaCoinSlice.reducer;