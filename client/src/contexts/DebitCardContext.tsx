import React, { createContext, useContext, useState, useEffect } from 'react';

export interface SpendingLimit {
  dailyLimit: number | null;
  monthlyLimit: number | null;
  dailySpent: number;
  monthlySpent: number;
  lastResetDate: Date;
}

export interface DebitCard {
  id: string;
  cardNumber: string;
  cardHolder: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  cardType: 'visa' | 'mastercard' | 'amex';
  isDefault: boolean;
  lastFourDigits: string;
  createdAt: Date;
  spendingLimit: SpendingLimit;
}

interface DebitCardContextType {
  debitCards: DebitCard[];
  addDebitCard: (card: Omit<DebitCard, 'id' | 'lastFourDigits' | 'createdAt' | 'spendingLimit'>) => void;
  removeDebitCard: (cardId: string) => void;
  setDefaultCard: (cardId: string) => void;
  getDefaultCard: () => DebitCard | undefined;
  updateSpendingLimit: (cardId: string, dailyLimit: number | null, monthlyLimit: number | null) => void;
  recordTransaction: (cardId: string, amount: number) => void;
  getCardSpendingStatus: (cardId: string) => { dailyPercentage: number; monthlyPercentage: number; isLimitExceeded: boolean };
}

const DebitCardContext = createContext<DebitCardContextType | undefined>(undefined);

export function DebitCardProvider({ children }: { children: React.ReactNode }) {
  const [debitCards, setDebitCards] = useState<DebitCard[]>(() => {
    const stored = localStorage.getItem('novabank_debit_cards');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('novabank_debit_cards', JSON.stringify(debitCards));
  }, [debitCards]);

  const addDebitCard = (cardData: Omit<DebitCard, 'id' | 'lastFourDigits' | 'createdAt' | 'spendingLimit'>) => {
    const lastFourDigits = cardData.cardNumber.slice(-4);
    const newCard: DebitCard = {
      ...cardData,
      id: `card_${Date.now()}`,
      lastFourDigits,
      createdAt: new Date(),
      spendingLimit: {
        dailyLimit: null,
        monthlyLimit: null,
        dailySpent: 0,
        monthlySpent: 0,
        lastResetDate: new Date(),
      },
    };

    setDebitCards(prev => {
      if (prev.length === 0) {
        return [{ ...newCard, isDefault: true }];
      }
      return [...prev, newCard];
    });
  };

  const removeDebitCard = (cardId: string) => {
    setDebitCards(prev => {
      const filtered = prev.filter(card => card.id !== cardId);
      if (filtered.length > 0 && !filtered.some(card => card.isDefault)) {
        filtered[0].isDefault = true;
      }
      return filtered;
    });
  };

  const setDefaultCard = (cardId: string) => {
    setDebitCards(prev =>
      prev.map(card => ({
        ...card,
        isDefault: card.id === cardId,
      }))
    );
  };

  const getDefaultCard = () => {
    return debitCards.find(card => card.isDefault);
  };

  const updateSpendingLimit = (cardId: string, dailyLimit: number | null, monthlyLimit: number | null) => {
    setDebitCards(prev =>
      prev.map(card =>
        card.id === cardId
          ? {
              ...card,
              spendingLimit: {
                ...card.spendingLimit,
                dailyLimit,
                monthlyLimit,
              },
            }
          : card
      )
    );
  };

  const recordTransaction = (cardId: string, amount: number) => {
    setDebitCards(prev =>
      prev.map(card => {
        if (card.id !== cardId) return card;

        const today = new Date();
        const lastReset = new Date(card.spendingLimit.lastResetDate);
        const isNewDay = today.toDateString() !== lastReset.toDateString();
        const isNewMonth = today.getMonth() !== lastReset.getMonth() || today.getFullYear() !== lastReset.getFullYear();

        return {
          ...card,
          spendingLimit: {
            ...card.spendingLimit,
            dailySpent: isNewDay ? amount : card.spendingLimit.dailySpent + amount,
            monthlySpent: isNewMonth ? amount : card.spendingLimit.monthlySpent + amount,
            lastResetDate: isNewDay || isNewMonth ? today : card.spendingLimit.lastResetDate,
          },
        };
      })
    );
  };

  const getCardSpendingStatus = (cardId: string): { dailyPercentage: number; monthlyPercentage: number; isLimitExceeded: boolean } => {
    const card = debitCards.find(c => c.id === cardId);
    if (!card) return { dailyPercentage: 0, monthlyPercentage: 0, isLimitExceeded: false };

    const { spendingLimit } = card;
    const dailyPercentage = spendingLimit.dailyLimit ? (spendingLimit.dailySpent / spendingLimit.dailyLimit) * 100 : 0;
    const monthlyPercentage = spendingLimit.monthlyLimit ? (spendingLimit.monthlySpent / spendingLimit.monthlyLimit) * 100 : 0;
    const isLimitExceeded: boolean =
      !!(spendingLimit.dailyLimit && spendingLimit.dailySpent > spendingLimit.dailyLimit) ||
      !!(spendingLimit.monthlyLimit && spendingLimit.monthlySpent > spendingLimit.monthlyLimit);

    return { dailyPercentage, monthlyPercentage, isLimitExceeded };
  };

  return (
    <DebitCardContext.Provider
      value={{
        debitCards,
        addDebitCard,
        removeDebitCard,
        setDefaultCard,
        getDefaultCard,
        updateSpendingLimit,
        recordTransaction,
        getCardSpendingStatus,
      }}
    >
      {children}
    </DebitCardContext.Provider>
  );
}

export function useDebitCards() {
  const context = useContext(DebitCardContext);
  if (!context) {
    throw new Error('useDebitCards must be used within DebitCardProvider');
  }
  return context;
}
