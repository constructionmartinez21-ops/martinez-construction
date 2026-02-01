import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Check, Star } from 'lucide-react';
import { useGetAllTestimonials, useApproveTestimonial, useDeleteTestimonial } from '../hooks/useQueries';
import { ServiceType } from '../backend';
import { toast } from 'sonner';

export default function TestimonialManager() {
  const { data: testimonials = [], isLoading } = useGetAllTestimonials();
  const approveTestimonial = useApproveTestimonial();
  const deleteTestimonial = useDeleteTestimonial();

  const handleApprove = async (id: string) => {
    try {
      await approveTestimonial.mutateAsync(id);
      toast.success('Testimonial approved');
    } catch (error) {
      console.error('Error approving testimonial:', error);
      toast.error('Failed to approve testimonial');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      try {
        await deleteTestimonial.mutateAsync(id);
        toast.success('Testimonial deleted');
      } catch (error) {
        console.error('Error deleting testimonial:', error);
        toast.error('Failed to delete testimonial');
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-martinez-charcoal mb-6">Manage Testimonials</h2>
        
        {isLoading ? (
          <p className="text-center text-martinez-charcoal/70">Loading testimonials...</p>
        ) : testimonials.length === 0 ? (
          <p className="text-center text-martinez-charcoal/70">No testimonials yet</p>
        ) : (
          <div className="space-y-4">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className={`border rounded-lg p-4 ${
                  testimonial.approved ? 'border-green-500 bg-green-50' : 'border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-martinez-charcoal">{testimonial.name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      {Array.from({ length: Number(testimonial.rating) }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-martinez-gold text-martinez-gold" />
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {!testimonial.approved && (
                      <Button
                        size="sm"
                        onClick={() => handleApprove(testimonial.id)}
                        disabled={approveTestimonial.isPending}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(testimonial.id)}
                      disabled={deleteTestimonial.isPending}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-martinez-charcoal/80 mb-2">{testimonial.comment}</p>
                <p className="text-sm text-martinez-charcoal/60">
                  Service: {testimonial.serviceType} | Status:{' '}
                  {testimonial.approved ? (
                    <span className="text-green-600 font-semibold">Approved</span>
                  ) : (
                    <span className="text-orange-600 font-semibold">Pending</span>
                  )}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
