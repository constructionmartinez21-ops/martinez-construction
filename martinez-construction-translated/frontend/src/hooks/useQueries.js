import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/client';

// Admin Check
export function useIsCallerAdmin() {
  const hasToken = !!localStorage.getItem('adminToken');
  
  return useQuery({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!hasToken) return false;
      try {
        const result = await apiClient.verifyAdmin();
        return result.isAdmin || false;
      } catch {
        return false;
      }
    },
    enabled: hasToken,
    retry: false,
  });
}

// Testimonials
export function useGetApprovedTestimonials() {
  return useQuery({
    queryKey: ['testimonials', 'approved'],
    queryFn: apiClient.getApprovedTestimonials,
  });
}

export function useGetAllTestimonials() {
  return useQuery({
    queryKey: ['testimonials', 'all'],
    queryFn: apiClient.getAllTestimonials,
  });
}

export function useAddTestimonial() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: apiClient.addTestimonial,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    },
  });
}

export function useApproveTestimonial() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => apiClient.approveTestimonial(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    },
  });
}

export function useDeleteTestimonial() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => apiClient.deleteTestimonial(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    },
  });
}

// Gallery
export function useGetImages() {
  return useQuery({
    queryKey: ['gallery', 'all'],
    queryFn: apiClient.getImages,
  });
}

export function useGetImagesByService(serviceType) {
  return useQuery({
    queryKey: ['gallery', serviceType],
    queryFn: () => apiClient.getImagesByService(serviceType),
    enabled: !!serviceType,
  });
}

export function useAddGalleryImages() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: apiClient.uploadGalleryImages,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gallery'] });
    },
  });
}

export function useDeleteGalleryImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => apiClient.deleteGalleryImage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gallery'] });
    },
  });
}

// Estimates
export function useSubmitEstimate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: apiClient.submitEstimate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['estimates'] });
    },
  });
}

export function useGetAllEstimates() {
  return useQuery({
    queryKey: ['estimates', 'all'],
    queryFn: apiClient.getAllEstimates,
  });
}

export function useGetPendingEstimates() {
  return useQuery({
    queryKey: ['estimates', 'pending'],
    queryFn: apiClient.getPendingEstimates,
  });
}

export function useMarkEstimateProcessed() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => apiClient.markEstimateProcessed(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['estimates'] });
    },
  });
}

export function useDeleteEstimateRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => apiClient.deleteEstimateRequest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['estimates'] });
    },
  });
}

// About Section
export function useGetAboutSection() {
  return useQuery({
    queryKey: ['about'],
    queryFn: apiClient.getAboutSection,
  });
}

export function useUpdateAboutSection() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: apiClient.updateAboutSection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['about'] });
    },
  });
}

// Content
export function useGetAllContent() {
  return useQuery({
    queryKey: ['content'],
    queryFn: apiClient.getAllContent,
  });
}

export function useUpdateContent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => apiClient.updateContent(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content'] });
    },
  });
}
