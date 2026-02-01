import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Trash2, CheckCircle, XCircle, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  useIsCallerAdmin,
  useGetAllTestimonials,
  useApproveTestimonial,
  useDeleteTestimonial,
} from '../hooks/useQueries';
import GalleryUpload from '../components/GalleryUpload';
import { toast } from 'sonner';

export default function AdminUploadPage() {
  const navigate = useNavigate();
  const [token, setToken] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { data: isAdmin, isLoading: isCheckingAdmin, refetch } = useIsCallerAdmin();
  const { data: testimonials = [] } = useGetAllTestimonials();
  const approveTestimonial = useApproveTestimonial();
  const deleteTestimonial = useDeleteTestimonial();

  useEffect(() => {
    // Check if admin token exists in localStorage
    const savedToken = localStorage.getItem('adminToken');
    if (savedToken) {
      setIsLoggedIn(true);
      refetch();
    }
  }, [refetch]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) {
      toast.error('Please enter admin token');
      return;
    }

    // Save token to localStorage
    localStorage.setItem('adminToken', token);
    setIsLoggedIn(true);
    
    // Verify token by refetching admin status
    const result = await refetch();
    if (!result.data) {
      localStorage.removeItem('adminToken');
      setIsLoggedIn(false);
      toast.error('Invalid admin token');
    } else {
      toast.success('Logged in successfully');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsLoggedIn(false);
    setToken('');
    toast.success('Logged out');
  };

  const handleApprove = async (id: string) => {
    try {
      await approveTestimonial.mutateAsync(id);
      toast.success('Testimonial approved');
    } catch (error) {
      toast.error('Failed to approve testimonial');
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      try {
        await deleteTestimonial.mutateAsync(id);
        toast.success('Testimonial deleted');
      } catch (error) {
        toast.error('Failed to delete testimonial');
      }
    }
  };

  // Login screen
  if (!isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-center text-2xl">Admin Login</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="token">Admin Token</Label>
                  <Input
                    id="token"
                    type="password"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="Enter admin token"
                    className="mt-2"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-martinez-gold hover:bg-martinez-gold/90 text-martinez-charcoal font-bold"
                >
                  Login
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Checking permissions
  if (isCheckingAdmin) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-martinez-charcoal/70">Verifying permissions...</p>
      </div>
    );
  }

  // Access denied
  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-martinez-charcoal mb-6">Access Denied</h1>
        <p className="text-martinez-charcoal/70 mb-8">Invalid admin token</p>
        <Button onClick={handleLogout}>Try Again</Button>
      </div>
    );
  }

  // Admin panel
  return (
    <div className="container mx-auto px-4 py-12 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-martinez-charcoal">Admin Panel</h1>
        <Button
          onClick={handleLogout}
          variant="outline"
          className="border-martinez-charcoal text-martinez-charcoal"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>

      <Tabs defaultValue="gallery" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="gallery">Gallery</TabsTrigger>
          <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
        </TabsList>

        <TabsContent value="gallery" className="space-y-8">
          <GalleryUpload />
        </TabsContent>

        <TabsContent value="testimonials" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Manage Testimonials ({testimonials.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {testimonials.length === 0 ? (
                <p className="text-center text-martinez-charcoal/70 py-8">No testimonials yet</p>
              ) : (
                <div className="space-y-4">
                  {testimonials.map((testimonial: any) => (
                    <div
                      key={testimonial.id}
                      className="border rounded-lg p-4 flex items-start justify-between"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <p className="font-semibold text-martinez-charcoal">{testimonial.name}</p>
                          {testimonial.approved ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600" />
                          )}
                        </div>
                        <p className="text-martinez-charcoal/70 mb-2">{testimonial.comment}</p>
                        <p className="text-sm text-martinez-charcoal/50">
                          Rating: {testimonial.rating}/5 | Service: {testimonial.serviceType}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {!testimonial.approved && (
                          <Button
                            onClick={() => handleApprove(testimonial.id)}
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Approve
                          </Button>
                        )}
                        <Button
                          onClick={() => handleDeleteTestimonial(testimonial.id)}
                          variant="destructive"
                          size="sm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
