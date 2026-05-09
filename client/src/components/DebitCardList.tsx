import { useState } from 'react';
import { useDebitCards } from '@/contexts/DebitCardContext';
import { Button } from '@/components/ui/button';
import { CreditCard, Trash2, Star, Plus, Settings } from 'lucide-react';
import { SpendingLimitsConfig } from './SpendingLimitsConfig';
import { SpendingLimitDisplay } from './SpendingLimitDisplay';
import { toast } from 'sonner';

interface DebitCardListProps {
  onAddNew: () => void;
  onSelectCard?: (cardId: string) => void;
  selectedCardId?: string;
  showLimits?: boolean;
}

export function DebitCardList({ onAddNew, onSelectCard, selectedCardId, showLimits = false }: DebitCardListProps) {
  const { debitCards, removeDebitCard, setDefaultCard } = useDebitCards();
  const [selectedLimitCardId, setSelectedLimitCardId] = useState<string | null>(null);

  const getCardBrand = (type: string) => {
    switch (type) {
      case 'visa':
        return '💳 Visa';
      case 'mastercard':
        return '💳 Mastercard';
      case 'amex':
        return '💳 American Express';
      default:
        return '💳 Card';
    }
  };

  const handleDelete = (cardId: string) => {
    removeDebitCard(cardId);
    toast.success('Card removed successfully');
  };

  const handleSetDefault = (cardId: string) => {
    setDefaultCard(cardId);
    toast.success('Default card updated');
  };

  if (debitCards.length === 0) {
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground text-center py-8">No debit cards added yet</p>
        <Button
          onClick={onAddNew}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Your First Card
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {debitCards.map((card) => (
          <div
            key={card.id}
            onClick={() => onSelectCard?.(card.id)}
            className={`relative overflow-hidden bg-gradient-to-br rounded-2xl p-4 border-2 transition-all duration-300 cursor-pointer group ${
              selectedCardId === card.id
                ? 'from-cyan-500/30 to-blue-600/30 border-cyan-500/50'
                : 'from-white/10 to-white/5 border-white/10 hover:border-white/20'
            }`}
          >
            <div className="relative z-10 space-y-3">
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-cyan-400" />
                  <span className="font-semibold text-foreground">{getCardBrand(card.cardType)}</span>
                </div>
                {card.isDefault && (
                  <div className="flex items-center gap-1 bg-yellow-500/20 px-2 py-1 rounded-full">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-semibold text-yellow-400">Default</span>
                  </div>
                )}
              </div>

              {/* Card Number */}
              <div className="font-mono text-lg font-bold text-foreground tracking-widest">
                •••• •••• •••• {card.lastFourDigits}
              </div>

              {/* Card Details */}
              <div className="flex items-center justify-between text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Cardholder</p>
                  <p className="font-semibold text-foreground">{card.cardHolder}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Expires</p>
                  <p className="font-semibold text-foreground">
                    {card.expiryMonth}/{card.expiryYear}
                  </p>
                </div>
              </div>

              {/* Spending Limits Display */}
              {showLimits && (
                <div className="pt-3 border-t border-white/10">
                  <SpendingLimitDisplay cardId={card.id} compact />
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-3">
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedLimitCardId(card.id);
                  }}
                  size="sm"
                  variant="outline"
                  className="flex-1 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 text-xs"
                >
                  <Settings className="w-3 h-3 mr-1" />
                  Limits
                </Button>
                {!card.isDefault && (
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSetDefault(card.id);
                    }}
                    size="sm"
                    variant="outline"
                    className="flex-1 border-white/10 text-foreground hover:bg-white/5 text-xs"
                  >
                    <Star className="w-3 h-3 mr-1" />
                    Default
                  </Button>
                )}
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(card.id);
                  }}
                  size="sm"
                  variant="outline"
                  className="flex-1 border-rose-500/30 text-rose-400 hover:bg-rose-500/10 text-xs"
                >
                  <Trash2 className="w-3 h-3 mr-1" />
                  Remove
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Spending Limits Config Modal */}
      {selectedLimitCardId && (
        <SpendingLimitsConfig
          cardId={selectedLimitCardId}
          isOpen={!!selectedLimitCardId}
          onClose={() => setSelectedLimitCardId(null)}
        />
      )}

      {/* Add New Card Button */}
      <Button
        onClick={onAddNew}
        variant="outline"
        className="w-full border-dashed border-white/20 text-foreground hover:bg-white/5 hover:border-white/40"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Another Card
      </Button>
    </div>
  );
}
