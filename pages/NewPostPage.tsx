import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BlogPost } from '../types';
import { uploadPostImage } from '../services/supabase';

type NewPostData = Omit<BlogPost, 'id' | 'created_at' | 'slug' | 'tags'>;

const NewPostPage: React.FC<{ onAddPost: (post: NewPostData) => Promise<void> }> = ({ onAddPost }) => {
  const [formData, setFormData] = useState<Omit<NewPostData, 'imageUrl'>>({
    title: '',
    author: '',
    summary: '',
    content: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (isSubmitting) return;

    if (!imageFile) {
      setError('Please select an image for the post.');
      return;
    }

    setIsSubmitting(true);
    try {
      const imageUrl = await uploadPostImage(imageFile);
      
      const postData: NewPostData = {
        ...formData,
        imageUrl: imageUrl,
      };

      await onAddPost(postData);
      navigate('/blog');

    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setError(null); // Clear error when a new image is selected
    }
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-serif text-zion-maroon mb-4">Create New Post</h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">Fill out the form below to add a new post to the blog.</p>
      </div>

      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-2xl border border-gray-200">
        <form onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
          <div className="mb-6">
            <label htmlFor="title" className="block text-gray-700 font-bold mb-2">Post Title</label>
            <input type="text" id="title" name="title" value={formData.title} onChange={handleTextChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={isSubmitting} />
          </div>
          
          <div className="mb-6">
              <label htmlFor="author" className="block text-gray-700 font-bold mb-2">Author Name</label>
              <input type="text" id="author" name="author" value={formData.author} onChange={handleTextChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={isSubmitting} />
          </div>

          <div className="mb-6">
              <label htmlFor="imageUrl" className="block text-gray-700 font-bold mb-2">Post Image</label>
              <input type="file" id="imageUrl" name="imageUrl" onChange={handleImageChange} className="w-full p-3 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-zion-maroon file:text-white hover:file:bg-opacity-80" accept="image/png, image/jpeg, image/gif" required disabled={isSubmitting} />
              {imagePreview && (
                  <div className="mt-4">
                      <p className="text-sm text-gray-600 mb-2">Image Preview:</p>
                      <img src={imagePreview} alt="Post preview" className="rounded-lg shadow-md w-full h-auto max-h-64 object-cover border" />
                  </div>
              )}
          </div>

          <div className="mb-6">
            <label htmlFor="summary" className="block text-gray-700 font-bold mb-2">Summary</label>
            <textarea id="summary" name="summary" rows={3} value={formData.summary} onChange={handleTextChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={isSubmitting}></textarea>
          </div>
          
          <div className="mb-6">
            <label htmlFor="content" className="block text-gray-700 font-bold mb-2">Full Content (HTML supported)</label>
            <textarea id="content" name="content" rows={10} value={formData.content} onChange={handleTextChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={isSubmitting}></textarea>
          </div>
          
          <div className="text-center">
            <button type="submit" className="bg-zion-gold text-zion-dark font-bold py-3 px-12 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg disabled:bg-gray-400" disabled={isSubmitting}>
              {isSubmitting ? 'Publishing...' : 'Publish Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewPostPage;