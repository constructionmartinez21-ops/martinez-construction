import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AddressAutocomplete from './AddressAutocomplete';
import { useSubmitEstimate } from '../hooks/useQueries';
import { ServiceType } from '../backend';
import { toast } from 'sonner';

export default function EstimateForm() {
  const navigate = useNavigate();
  const submitEstimate = useSubmitEstimate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: ServiceType.general,
    details: '',
    address: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const request = {
        id: `est-${Date.now()}`,
        name: formData.name,
        phone: formData.phone,
        email: formData.email || undefined,
        serviceType: formData.serviceType,
        details: formData.details,
        address: formData.address,
        submitted: BigInt(Date.now()),
        processed: false,
      };

      await submitEstimate.mutateAsync(request);
      navigate({ to: '/thank-you' });
    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Failed to submit estimate request. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-white p-10 rounded-xl shadow-gold-glow-soft border-2 border-martinez-gold">
      <div>
        <Label htmlFor="name" className="text-lg font-semibold text-martinez-charcoal">Name *</Label>
        <Input
          id="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="mt-3 h-14 text-lg border-2 border-martinez-gold focus:border-martinez-gold focus:ring-martinez-gold"
          aria-required="true"
        />
      </div>

      <div>
        <Label htmlFor="phone" className="text-lg font-semibold text-martinez-charcoal">Phone Number *</Label>
        <Input
          id="phone"
          type="tel"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="mt-3 h-14 text-lg border-2 border-martinez-gold focus:border-martinez-gold focus:ring-martinez-gold"
          aria-required="true"
        />
      </div>

      <div>
        <Label htmlFor="email" className="text-lg font-semibold text-martinez-charcoal">Email</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="mt-3 h-14 text-lg border-2 border-martinez-gold focus:border-martinez-gold focus:ring-martinez-gold"
        />
      </div>

      <div>
        <Label htmlFor="serviceType" className="text-lg font-semibold text-martinez-charcoal">Service Type</Label>
        <Select
          value={formData.serviceType}
          onValueChange={(value) => setFormData({ ...formData, serviceType: value as ServiceType })}
        >
          <SelectTrigger className="mt-3 h-14 text-lg border-2 border-martinez-gold focus:border-martinez-gold focus:ring-martinez-gold bg-white" id="serviceType">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-white border-2 border-martinez-gold">
            <SelectItem value={ServiceType.roofing} className="text-lg py-3 cursor-pointer hover:bg-martinez-gold/10">Roofing</SelectItem>
            <SelectItem value={ServiceType.concrete} className="text-lg py-3 cursor-pointer hover:bg-martinez-gold/10">Concrete</SelectItem>
            <SelectItem value={ServiceType.fencing} className="text-lg py-3 cursor-pointer hover:bg-martinez-gold/10">Fencing</SelectItem>
            <SelectItem value={ServiceType.general} className="text-lg py-3 cursor-pointer hover:bg-martinez-gold/10">General / Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="address" className="text-lg font-semibold text-martinez-charcoal">Project Address</Label>
        <AddressAutocomplete
          value={formData.address}
          onChange={(value) => setFormData({ ...formData, address: value })}
        />
      </div>

      <div>
        <Label htmlFor="details" className="text-lg font-semibold text-martinez-charcoal">Project Details</Label>
        <Textarea
          id="details"
          rows={6}
          value={formData.details}
          onChange={(e) => setFormData({ ...formData, details: e.target.value })}
          placeholder="Tell us about your project..."
          className="mt-3 text-lg border-2 border-martinez-gold focus:border-martinez-gold focus:ring-martinez-gold"
        />
      </div>

      <p className="text-base text-martinez-charcoal/60 leading-relaxed">
        By submitting this form, you consent to be contacted by Martinez Construction regarding your estimate request.
      </p>

      <Button
        type="submit"
        disabled={submitEstimate.isPending}
        className="w-full bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold py-7 text-xl rounded-lg transition-all duration-300"
      >
        {submitEstimate.isPending ? 'Submitting...' : 'Request Free Estimate'}
      </Button>
    </form>
  );
}
