import { useDebitCards } from '@/contexts/DebitCardContext';
import { AlertTriangle, TrendingUp } from 'lucide-react';

interface SpendingLimitDisplayProps {
  cardId: string;
  compact?: boolean;
}

export function SpendingLimitDisplay({ cardId, compact = false }: SpendingLimitDisplayProps) {
  const { debitCards, getCardSpendingStatus } = useDebitCards();
  const card = debitCards.find(c => c.id === cardId);
  const status = getCardSpendingStatus(cardId);

  if (!card) return null;

  const { spendingLimit } = card;
  const hasLimits = spendingLimit.dailyLimit || spendingLimit.monthlyLimit;

  if (!hasLimits) return null;

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return 'from-rose-500 to-rose-600';
    if (percentage >= 80) return 'from-amber-500 to-amber-600';
    if (percentage >= 50) return 'from-cyan-500 to-blue-600';
    return 'from-emerald-500 to-teal-600';
  };

  const getProgressTextColor = (percentage: number) => {
    if (percentage >= 100) return 'text-rose-400';
    if (percentage >= 80) return 'text-amber-400';
    if (percentage >= 50) return 'text-cyan-400';
    return 'text-emerald-400';
  };

  if (compact) {
    return (
      <div className="space-y-2">
        {spendingLimit.dailyLimit && (
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Daily</span>
              <span className={`font-semibold ${getProgressTextColor(status.dailyPercentage)}`}>
                ${spendingLimit.dailySpent.toFixed(2)} / ${spendingLimit.dailyLimit.toFixed(2)}
              </span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${getProgressColor(status.dailyPercentage)} transition-all duration-300`}
                style={{ width: `${Math.min(status.dailyPercentage, 100)}%` }}
              />
            </div>
          </div>
        )}

        {spendingLimit.monthlyLimit && (
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Monthly</span>
              <span className={`font-semibold ${getProgressTextColor(status.monthlyPercentage)}`}>
                ${spendingLimit.monthlySpent.toFixed(2)} / ${spendingLimit.monthlyLimit.toFixed(2)}
              </span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${getProgressColor(status.monthlyPercentage)} transition-all duration-300`}
                style={{ width: `${Math.min(status.monthlyPercentage, 100)}%` }}
              />
            </div>
          </div>
        )}

        {status.isLimitExceeded && (
          <div className="flex items-center gap-2 mt-2 p-2 bg-rose-500/10 rounded border border-rose-500/20">
            <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span className="text-xs text-rose-400 font-semibold">Limit exceeded</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {spendingLimit.dailyLimit && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-semibold text-foreground">Daily Limit</span>
            </div>
            <span className={`text-sm font-bold ${getProgressTextColor(status.dailyPercentage)}`}>
              {Math.round(status.dailyPercentage)}%
            </span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${getProgressColor(status.dailyPercentage)} transition-all duration-300`}
              style={{ width: `${Math.min(status.dailyPercentage, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>${spendingLimit.dailySpent.toFixed(2)} spent</span>
            <span>of ${spendingLimit.dailyLimit.toFixed(2)}</span>
          </div>
        </div>
      )}

      {spendingLimit.monthlyLimit && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold text-foreground">Monthly Limit</span>
            </div>
            <span className={`text-sm font-bold ${getProgressTextColor(status.monthlyPercentage)}`}>
              {Math.round(status.monthlyPercentage)}%
            </span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${getProgressColor(status.monthlyPercentage)} transition-all duration-300`}
              style={{ width: `${Math.min(status.monthlyPercentage, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>${spendingLimit.monthlySpent.toFixed(2)} spent</span>
            <span>of ${spendingLimit.monthlyLimit.toFixed(2)}</span>
          </div>
        </div>
      )}

      {status.isLimitExceeded && (
        <div className="flex items-start gap-3 p-3 bg-rose-500/10 rounded-lg border border-rose-500/20">
          <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-rose-400">Spending Limit Exceeded</p>
            <p className="text-xs text-rose-300 mt-1">
              You have exceeded one or more of your spending limits. Future transactions may be blocked.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
