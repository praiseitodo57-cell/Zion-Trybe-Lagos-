import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import NotFoundPage from './NotFoundPage';
import { BlogPost } from '../types';
import { useAuth } from '../contexts/AuthContext';

const BlogPostPage: React.FC<{ posts: BlogPost[]; onDeletePost: (id: number) => void; }> = ({ posts, onDeletePost }) => {
  const { slug } = useParams<{ slug: string }>();
  const { session } = useAuth();
  const navigate = useNavigate();
  const post = posts.find(p => p.slug === slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
        onDeletePost(post.id);
        navigate('/blog');
    }
  };

  return (
    <div className="bg-white">
      <div className="relative h-96">
        <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" loading="lazy"/>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-center text-white p-4">
                <h1 className="text-5xl font-serif font-bold text-zion-gold">{post.title}</h1>
                <p className="text-lg mt-4">{new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} by {post.author}</p>
            </div>
        </div>
      </div>
      <div className="container mx-auto max-w-4xl px-6 py-16">
        {session && (
            <div className="mb-8 flex justify-end gap-4">
                <Link to={`/dashboard/edit-post/${post.slug}`} className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold py-2 px-5 rounded-lg hover:bg-blue-700 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
                    Edit Post
                </Link>
                <button onClick={handleDelete} className="inline-flex items-center gap-2 bg-red-600 text-white font-bold py-2 px-5 rounded-lg hover:bg-red-700 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
                    Delete Post
                </button>
            </div>
        )}
        <article className="prose lg:prose-xl max-w-none text-gray-800" dangerouslySetInnerHTML={{ __html: post.content }}></article>
        <div className="mt-12">
            <h3 className="text-xl font-bold mb-4">Tags:</h3>
            <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                    <span key={tag} className="bg-zion-maroon text-white text-sm font-semibold px-3 py-1 rounded-full">{tag}</span>
                ))}
            </div>
        </div>
        <div className="mt-16 border-t pt-8 text-center">
          <Link to="/blog" className="text-zion-maroon font-bold hover:text-zion-gold transition-colors duration-300">
            &larr; Back to All Posts
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;