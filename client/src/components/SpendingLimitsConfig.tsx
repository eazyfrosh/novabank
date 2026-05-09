import { useState } from 'react';
import { useDebitCards } from '@/contexts/DebitCardContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertCircle, Check, X } from 'lucide-react';
import { toast } from 'sonner';

interface SpendingLimitsConfigProps {
  cardId: string;
  isOpen: boolean;
  onClose: () => void;
}

export function SpendingLimitsConfig({ cardId, isOpen, onClose }: SpendingLimitsConfigProps) {
  const { debitCards, updateSpendingLimit } = useDebitCards();
  const card = debitCards.find(c => c.id === cardId);

  const [dailyLimit, setDailyLimit] = useState<string>(
    card?.spendingLimit.dailyLimit ? card.spendingLimit.dailyLimit.toString() : ''
  );
  const [monthlyLimit, setMonthlyLimit] = useState<string>(
    card?.spendingLimit.monthlyLimit ? card.spendingLimit.monthlyLimit.toString() : ''
  );
  const [isSaving, setIsSaving] = useState(false);

  if (!card) return null;

  const handleSave = () => {
    const daily = dailyLimit ? parseFloat(dailyLimit) : null;
    const monthly = monthlyLimit ? parseFloat(monthlyLimit) : null;

    if ((daily && daily <= 0) || (monthly && monthly <= 0)) {
      toast.error('Limits must be greater than 0');
      return;
    }

    if (daily && monthly && daily > monthly) {
      toast.error('Daily limit cannot exceed monthly limit');
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      updateSpendingLimit(cardId, daily, monthly);
      setIsSaving(false);
      toast.success('Spending limits updated successfully');
      onClose();
    }, 500);
  };

  const handleRemoveLimits = () => {
    updateSpendingLimit(cardId, null, null);
    setDailyLimit('');
    setMonthlyLimit('');
    toast.success('Spending limits removed');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-white/10 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">Set Spending Limits</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Configure daily and monthly spending limits for •••• {card.lastFourDigits}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Daily Limit */}
          <div className="space-y-3">
            <Label htmlFor="dailyLimit" className="text-sm font-medium text-foreground">
              Daily Limit (Optional)
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground font-semibold">$</span>
              <Input
                id="dailyLimit"
                type="number"
                placeholder="0.00"
                value={dailyLimit}
                onChange={(e) => setDailyLimit(e.target.value)}
                className="pl-8 bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Maximum amount you can spend per day. Leave empty for no limit.
            </p>
          </div>

          {/* Monthly Limit */}
          <div className="space-y-3">
            <Label htmlFor="monthlyLimit" className="text-sm font-medium text-foreground">
              Monthly Limit (Optional)
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground font-semibold">$</span>
              <Input
                id="monthlyLimit"
                type="number"
                placeholder="0.00"
                value={monthlyLimit}
                onChange={(e) => setMonthlyLimit(e.target.value)}
                className="pl-8 bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Maximum amount you can spend per month. Leave empty for no limit.
            </p>
          </div>

          {/* Info Box */}
          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3 flex gap-3">
            <AlertCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-foreground">
              <p className="font-semibold mb-1">How it works</p>
              <p className="text-muted-foreground text-xs">
                You'll receive alerts when you reach 80% of your limit. Transactions exceeding the limit will be blocked.
              </p>
            </div>
          </div>

          {/* Current Limits Display */}
          {(card.spendingLimit.dailyLimit || card.spendingLimit.monthlyLimit) && (
            <div className="bg-white/5 rounded-lg p-3 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground">Current Limits</p>
              {card.spendingLimit.dailyLimit && (
                <div className="flex justify-between text-sm">
                  <span className="text-foreground">Daily:</span>
                  <span className="font-semibold text-cyan-400">${card.spendingLimit.dailyLimit.toFixed(2)}</span>
                </div>
              )}
              {card.spendingLimit.monthlyLimit && (
                <div className="flex justify-between text-sm">
                  <span className="text-foreground">Monthly:</span>
                  <span className="font-semibold text-cyan-400">${card.spendingLimit.monthlyLimit.toFixed(2)}</span>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            {(card.spendingLimit.dailyLimit || card.spendingLimit.monthlyLimit) && (
              <Button
                onClick={handleRemoveLimits}
                variant="outline"
                className="flex-1 border-rose-500/30 text-rose-400 hover:bg-rose-500/10"
              >
                <X className="w-4 h-4 mr-2" />
                Remove Limits
              </Button>
            )}
            <Button
              onClick={handleSave}
              disabled={isSaving || (!dailyLimit && !monthlyLimit)}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Save Limits
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
