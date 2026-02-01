import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Upload } from 'lucide-react';
import { useGetImages, useAddGalleryImages, useDeleteGalleryImage } from '../hooks/useQueries';
import { toast } from 'sonner';

export default function GalleryUpload() {
  const { data: images = [], isLoading } = useGetImages();
  const addImages = useAddGalleryImages();
  const deleteImage = useDeleteGalleryImage();

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [serviceType, setServiceType] = useState<string>('roofing');
  const [captions, setCaptions] = useState<string[]>([]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedFiles(files);
      setCaptions(new Array(files.length).fill(''));
    }
  };

  const handleCaptionChange = (index: number, value: string) => {
    const newCaptions = [...captions];
    newCaptions[index] = value;
    setCaptions(newCaptions);
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      toast.error('Please select at least one image');
      return;
    }

    try {
      const formData = new FormData();
      
      selectedFiles.forEach((file) => {
        formData.append('images', file);
      });
      
      formData.append('serviceType', serviceType);
      formData.append('captions', JSON.stringify(captions));

      await addImages.mutateAsync(formData);

      toast.success('Images uploaded successfully!');
      setSelectedFiles([]);
      setCaptions([]);
      // Reset file input
      const fileInput = document.getElementById('gallery-files') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    } catch (error) {
      console.error('Error uploading images:', error);
      toast.error('Failed to upload images');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this image?')) {
      try {
        await deleteImage.mutateAsync(id);
        toast.success('Image deleted successfully');
      } catch (error) {
        console.error('Error deleting image:', error);
        toast.error('Failed to delete image');
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Upload Form */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-martinez-charcoal mb-6">Upload Gallery Images</h2>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="gallery-files">Select Images</Label>
            <Input
              id="gallery-files"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="gallery-service">Service Type</Label>
            <Select value={serviceType} onValueChange={setServiceType}>
              <SelectTrigger id="gallery-service" className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="roofing">Roofing</SelectItem>
                <SelectItem value="concrete">Concrete</SelectItem>
                <SelectItem value="fencing">Fencing</SelectItem>
                <SelectItem value="general">General</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {selectedFiles.length > 0 && (
            <div className="space-y-3">
              <Label>Captions for Selected Images</Label>
              {selectedFiles.map((file, index) => (
                <div key={index} className="bg-gray-50 rounded p-3">
                  <p className="text-sm font-medium text-martinez-charcoal mb-2">{file.name}</p>
                  <Input
                    value={captions[index] || ''}
                    onChange={(e) => handleCaptionChange(index, e.target.value)}
                    placeholder="Enter caption (optional)"
                  />
                </div>
              ))}
            </div>
          )}

          <Button
            onClick={handleUpload}
            disabled={addImages.isPending || selectedFiles.length === 0}
            className="w-full bg-martinez-gold hover:bg-martinez-gold/90 text-martinez-charcoal font-bold"
          >
            <Upload className="mr-2 h-5 w-5" />
            {addImages.isPending ? 'Uploading...' : `Upload ${selectedFiles.length} Image(s)`}
          </Button>
        </div>
      </div>

      {/* Gallery List */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-martinez-charcoal mb-6">Manage Gallery</h2>
        
        {isLoading ? (
          <p className="text-center text-martinez-charcoal/70">Loading images...</p>
        ) : images.length === 0 ? (
          <p className="text-center text-martinez-charcoal/70">No images uploaded yet</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image: any) => (
              <div key={image.id} className="relative group">
                <img
                  src={image.imageUrl}
                  alt={image.caption}
                  className="w-full h-32 object-cover rounded"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded flex items-center justify-center">
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => handleDelete(image.id)}
                    disabled={deleteImage.isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-martinez-charcoal/70 mt-1 truncate">{image.caption}</p>
                <p className="text-xs text-martinez-charcoal/50 capitalize">{image.serviceType}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
