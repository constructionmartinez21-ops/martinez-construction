import { Button } from '@/components/ui/button';
import { Check, Trash2 } from 'lucide-react';
import { useGetAllEstimates, useMarkEstimateProcessed, useDeleteEstimateRequest } from '../hooks/useQueries';
import { toast } from 'sonner';

export default function EstimateManager() {
  const { data: estimates = [], isLoading } = useGetAllEstimates();
  const markProcessed = useMarkEstimateProcessed();
  const deleteEstimate = useDeleteEstimateRequest();

  const handleMarkProcessed = async (id: string) => {
    try {
      await markProcessed.mutateAsync(id);
      toast.success('Estimate marked as processed');
    } catch (error) {
      console.error('Error marking estimate:', error);
      toast.error('Failed to mark estimate');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this estimate request?')) {
      try {
        await deleteEstimate.mutateAsync(id);
        toast.success('Estimate deleted');
      } catch (error) {
        console.error('Error deleting estimate:', error);
        toast.error('Failed to delete estimate');
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-martinez-charcoal mb-6">Manage Estimate Requests</h2>
        
        {isLoading ? (
          <p className="text-center text-martinez-charcoal/70">Loading estimates...</p>
        ) : estimates.length === 0 ? (
          <p className="text-center text-martinez-charcoal/70">No estimate requests yet</p>
        ) : (
          <div className="space-y-4">
            {estimates.map((estimate) => (
              <div
                key={estimate.id}
                className={`border rounded-lg p-4 ${
                  estimate.processed ? 'border-green-500 bg-green-50' : 'border-orange-500 bg-orange-50'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-martinez-charcoal text-lg">{estimate.name}</h3>
                    <p className="text-martinez-charcoal/70">
                      <a href={`tel:${estimate.phone}`} className="text-martinez-gold hover:underline">
                        {estimate.phone}
                      </a>
                    </p>
                    {estimate.email && (
                      <p className="text-martinez-charcoal/70">
                        <a href={`mailto:${estimate.email}`} className="text-martinez-gold hover:underline">
                          {estimate.email}
                        </a>
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {!estimate.processed && (
                      <Button
                        size="sm"
                        onClick={() => handleMarkProcessed(estimate.id)}
                        disabled={markProcessed.isPending}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Check className="h-4 w-4 mr-1" />
                        Mark Done
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(estimate.id)}
                      disabled={deleteEstimate.isPending}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Service:</span> {estimate.serviceType}
                  </p>
                  {estimate.address && (
                    <p>
                      <span className="font-semibold">Address:</span> {estimate.address}
                    </p>
                  )}
                  {estimate.details && (
                    <p>
                      <span className="font-semibold">Details:</span> {estimate.details}
                    </p>
                  )}
                  <p>
                    <span className="font-semibold">Status:</span>{' '}
                    {estimate.processed ? (
                      <span className="text-green-600 font-semibold">Processed</span>
                    ) : (
                      <span className="text-orange-600 font-semibold">Pending</span>
                    )}
                  </p>
                  <p className="text-martinez-charcoal/60">
                    Submitted: {new Date(Number(estimate.submitted)).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
