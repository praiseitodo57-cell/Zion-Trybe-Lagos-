import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { Session } from '@supabase/supabase-js';

const BlogPostCard: React.FC<{ post: BlogPost; onDelete: (id: number) => void; session: Session | null; }> = ({ post, onDelete, session }) => {
    
    const handleDelete = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
            onDelete(post.id);
        }
    };
    
    return (
        <div className="bg-white rounded-lg shadow-xl overflow-hidden group relative">
            {session && (
                <div className="absolute top-2 right-2 z-10 flex gap-2">
                    <Link to={`/dashboard/edit-post/${post.slug}`} className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors shadow-lg" aria-label="Edit post">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
                    </Link>
                    <button onClick={handleDelete} className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors shadow-lg" aria-label="Delete post">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
                    </button>
                </div>
            )}
            <Link to={`/blog/${post.slug}`}>
                <div className="overflow-hidden">
                    <img src={post.imageUrl} alt={post.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6">
                    <p className="text-zion-maroon text-sm font-semibold mb-2">{new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} &bull; {post.author}</p>
                    <h3 className="text-2xl font-serif text-zion-dark mb-3 group-hover:text-zion-gold transition-colors duration-300">{post.title}</h3>
                    <p className="text-gray-700 mb-4">{post.summary}</p>
                    <span className="font-bold text-zion-maroon group-hover:text-zion-gold transition-colors duration-300">Read More &rarr;</span>
                </div>
            </Link>
        </div>
    );
};


const BlogListPage: React.FC<{ posts: BlogPost[]; onDeletePost: (id: number) => void; }> = ({ posts, onDeletePost }) => {
  const { session } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    if (!searchQuery) {
      return posts;
    }
    const lowercasedQuery = searchQuery.toLowerCase();
    return posts.filter(post =>
      post.title.toLowerCase().includes(lowercasedQuery) ||
      post.summary.toLowerCase().includes(lowercasedQuery) ||
      post.tags.some(tag => tag.toLowerCase().includes(lowercasedQuery))
    );
  }, [posts, searchQuery]);
  
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <div className="text-center md:text-left">
          <h1 className="text-5xl font-serif text-zion-maroon mb-4">Our Blog</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto md:mx-0">Weekly encouragement, thoughts, and updates from the Zion Trybe community.</p>
        </div>
        {session && (
          <Link to="/dashboard/new-post" className="bg-zion-gold text-zion-dark font-bold py-2 px-5 rounded-lg hover:bg-yellow-400 transition-colors duration-300 whitespace-nowrap">
              + New Post
          </Link>
        )}
      </div>

      {/* Search Bar */}
      <div className="mb-12">
        <div className="relative max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search posts by title, summary, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full p-4 pl-12 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-zion-gold focus:border-zion-gold transition-colors"
            aria-label="Search blog posts"
          />
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <BlogPostCard key={post.slug} post={post} onDelete={onDeletePost} session={session} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-lg">
          <h2 className="text-2xl font-serif text-zion-maroon">No Posts Found</h2>
          <p className="text-gray-600 mt-2">We couldn't find any posts matching "{searchQuery}". Try a different search term.</p>
        </div>
      )}
    </div>
  );
};

export default BlogListPage;