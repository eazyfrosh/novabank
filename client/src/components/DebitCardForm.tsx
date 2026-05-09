import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useDebitCards } from '@/contexts/DebitCardContext';
import { CreditCard, X } from 'lucide-react';
import { toast } from 'sonner';

interface DebitCardFormProps {
  onClose: () => void;
  onSuccess?: () => void;
}

export function DebitCardForm({ onClose, onSuccess }: DebitCardFormProps) {
  const { addDebitCard } = useDebitCards();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    cardType: 'visa' as 'visa' | 'mastercard' | 'amex',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === 'cardNumber') {
      // Remove non-digits and limit to 16
      const cleaned = value.replace(/\D/g, '').slice(0, 16);
      // Auto-detect card type
      let cardType: 'visa' | 'mastercard' | 'amex' = 'visa';
      if (cleaned.startsWith('4')) cardType = 'visa';
      else if (cleaned.startsWith('5')) cardType = 'mastercard';
      else if (cleaned.startsWith('3')) cardType = 'amex';
      
      setFormData(prev => ({
        ...prev,
        cardNumber: cleaned,
        cardType,
      }));
    } else if (name === 'cvv') {
      // Limit CVV to 4 digits
      const cleaned = value.replace(/\D/g, '').slice(0, 4);
      setFormData(prev => ({ ...prev, cvv: cleaned }));
    } else if (name === 'expiryMonth') {
      // Limit to 2 digits and ensure valid month
      const cleaned = value.replace(/\D/g, '').slice(0, 2);
      const month = parseInt(cleaned) || 0;
      if (month > 12) return;
      setFormData(prev => ({ ...prev, expiryMonth: cleaned }));
    } else if (name === 'expiryYear') {
      // Limit to 2 digits
      const cleaned = value.replace(/\D/g, '').slice(0, 2);
      setFormData(prev => ({ ...prev, expiryYear: cleaned }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const formatCardNumber = (num: string) => {
    return num.replace(/(\d{4})/g, '$1 ').trim();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.cardNumber || formData.cardNumber.length !== 16) {
      toast.error('Please enter a valid 16-digit card number');
      return;
    }
    if (!formData.cardHolder.trim()) {
      toast.error('Please enter cardholder name');
      return;
    }
    if (!formData.expiryMonth || !formData.expiryYear) {
      toast.error('Please enter expiry date');
      return;
    }
    if (!formData.cvv || formData.cvv.length < 3) {
      toast.error('Please enter a valid CVV');
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      addDebitCard({
        cardNumber: formData.cardNumber,
        cardHolder: formData.cardHolder,
        expiryMonth: formData.expiryMonth,
        expiryYear: formData.expiryYear,
        cvv: formData.cvv,
        cardType: formData.cardType,
        isDefault: false,
      });

      toast.success('Debit card added successfully!');
      onSuccess?.();
      onClose();
    } catch (error) {
      toast.error('Failed to add card. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-foreground">Add Debit Card</h3>
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-foreground transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Card Preview */}
        <div className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <CreditCard className="w-8 h-8 text-cyan-400" />
            <span className="text-sm font-semibold text-muted-foreground uppercase">{formData.cardType}</span>
          </div>
          <div className="text-2xl font-mono font-bold text-foreground tracking-widest">
            {formData.cardNumber ? formatCardNumber(formData.cardNumber) : '•••• •••• •••• ••••'}
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Cardholder</p>
              <p className="font-semibold text-foreground uppercase">{formData.cardHolder || 'Your Name'}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Expires</p>
              <p className="font-semibold text-foreground">
                {formData.expiryMonth || 'MM'}/{formData.expiryYear || 'YY'}
              </p>
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="cardNumber" className="text-foreground">Card Number</Label>
            <Input
              id="cardNumber"
              name="cardNumber"
              placeholder="1234 5678 9012 3456"
              value={formatCardNumber(formData.cardNumber)}
              onChange={handleInputChange}
              maxLength={19}
              className="mt-2 bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground"
              required
            />
          </div>

          <div>
            <Label htmlFor="cardHolder" className="text-foreground">Cardholder Name</Label>
            <Input
              id="cardHolder"
              name="cardHolder"
              placeholder="John Doe"
              value={formData.cardHolder}
              onChange={handleInputChange}
              className="mt-2 bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="expiryMonth" className="text-foreground">Month</Label>
              <Input
                id="expiryMonth"
                name="expiryMonth"
                placeholder="MM"
                value={formData.expiryMonth}
                onChange={handleInputChange}
                maxLength={2}
                className="mt-2 bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground text-center"
                required
              />
            </div>
            <div>
              <Label htmlFor="expiryYear" className="text-foreground">Year</Label>
              <Input
                id="expiryYear"
                name="expiryYear"
                placeholder="YY"
                value={formData.expiryYear}
                onChange={handleInputChange}
                maxLength={2}
                className="mt-2 bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground text-center"
                required
              />
            </div>
            <div>
              <Label htmlFor="cvv" className="text-foreground">CVV</Label>
              <Input
                id="cvv"
                name="cvv"
                placeholder="123"
                value={formData.cvv}
                onChange={handleInputChange}
                maxLength={4}
                className="mt-2 bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground text-center"
                required
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            onClick={onClose}
            variant="outline"
            className="flex-1 border-white/10 text-foreground hover:bg-white/5"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
          >
            {isLoading ? 'Adding...' : 'Add Card'}
          </Button>
        </div>
      </form>
    </div>
  );
}
