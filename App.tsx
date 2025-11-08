import React, { Suspense, lazy, useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import PageWrapper from './components/PageWrapper';
import { BlogPost, Event } from './types';
import { blogPosts as initialPosts } from './constants';
import { getPosts, addPost as apiAddPost, updatePost as apiUpdatePost, deletePost as apiDeletePost, getEvents, addEvent as apiAddEvent, updateEvent as apiUpdateEvent, deleteEvent as apiDeleteEvent } from './services/supabase';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const SermonsPage = lazy(() => import('./pages/SermonsPage'));
const AppointmentPage = lazy(() => import('./pages/AppointmentPage'));
const BlogListPage = lazy(() => import('./pages/BlogListPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const GivingPage = lazy(() => import('./pages/GivingPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NewPostPage = lazy(() => import('./pages/NewPostPage'));
const EditPostPage = lazy(() => import('./pages/EditPostPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const DepartmentsPage = lazy(() => import('./pages/WorshipPage'));
const ChartsPage = lazy(() => import('./pages/ChartsPage'));
const NewEventPage = lazy(() => import('./pages/NewEventPage'));
const EditEventPage = lazy(() => import('./pages/EditEventPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const App: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postsResponse, eventsResponse] = await Promise.all([getPosts(), getEvents()]);

        if (postsResponse && postsResponse.length > 0) {
          setPosts(postsResponse);
        } else {
          console.warn("Could not fetch posts from Supabase or no posts found. Falling back to initial constant data.");
          setPosts(initialPosts);
        }
        
        if (eventsResponse && eventsResponse.length > 0) {
            setEvents(eventsResponse);
        } else {
            console.warn("Could not fetch events from Supabase or no events found.");
        }
      } catch (error) {
        console.error("Failed to load data from Supabase, using fallbacks where available.", error);
        setPosts(initialPosts);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddPost = async (postData: Omit<BlogPost, 'id' | 'created_at' | 'slug' | 'tags'>): Promise<void> => {
    const slug = postData.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const postToAdd: Omit<BlogPost, 'id' | 'created_at'> = { ...postData, slug: slug, tags: ['New', 'Community'] };
    const newPost = await apiAddPost(postToAdd);
    if (newPost) setPosts(prev => [newPost as BlogPost, ...prev]);
  };

  const handleUpdatePost = async (postId: number, postData: Partial<Omit<BlogPost, 'id' | 'created_at'>>): Promise<void> => {
    const updatedPost = await apiUpdatePost(postId, postData);
    if (updatedPost) setPosts(prev => prev.map(p => p.id === postId ? { ...p, ...updatedPost } as BlogPost : p));
  };
  
  const handleDeletePost = async (postId: number): Promise<void> => {
    await apiDeletePost(postId);
    setPosts(prev => prev.filter(p => p.id !== postId));
  };
  
  const handleAddEvent = async (eventData: Omit<Event, 'id' | 'created_at'>): Promise<void> => {
    const newEvent = await apiAddEvent(eventData);
    if (newEvent) setEvents(prev => [newEvent as Event, ...prev]);
  };

  const handleUpdateEvent = async (eventId: number, eventData: Partial<Omit<Event, 'id' | 'created_at'>>): Promise<void> => {
    const updatedEvent = await apiUpdateEvent(eventId, eventData);
    if (updatedEvent) setEvents(prev => prev.map(e => e.id === eventId ? { ...e, ...updatedEvent } as Event : e));
  };

  const handleDeleteEvent = async (eventId: number): Promise<void> => {
    await apiDeleteEvent(eventId);
    setEvents(prev => prev.filter(e => e.id !== eventId));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-zion-off-white">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-zion-maroon"></div>
      </div>
    );
  }

  return (
    <HashRouter>
      <AuthProvider>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Suspense fallback={<div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-zion-maroon"></div></div>}>
              <Routes>
                <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
                <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
                <Route path="/events" element={<PageWrapper><EventsPage events={events} onDeleteEvent={handleDeleteEvent} /></PageWrapper>} />
                <Route path="/sermons" element={<PageWrapper><SermonsPage /></PageWrapper>} />
                <Route path="/appointment" element={<PageWrapper><AppointmentPage /></PageWrapper>} />
                <Route path="/blog" element={<PageWrapper><BlogListPage posts={posts} onDeletePost={handleDeletePost} /></PageWrapper>} />
                <Route path="/blog/:slug" element={<PageWrapper><BlogPostPage posts={posts} onDeletePost={handleDeletePost} /></PageWrapper>} />
                <Route path="/giving" element={<PageWrapper><GivingPage /></PageWrapper>} />
                <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
                <Route path="/departments" element={<PageWrapper><DepartmentsPage /></PageWrapper>} />
                <Route path="/login" element={<PageWrapper><LoginPage /></PageWrapper>} />
                <Route path="/analytics" element={<PageWrapper><ChartsPage /></PageWrapper>} />
                {/* Protected Routes */}
                <Route path="/dashboard/new-post" element={<ProtectedRoute><PageWrapper><NewPostPage onAddPost={handleAddPost} /></PageWrapper></ProtectedRoute>} />
                <Route path="/dashboard/edit-post/:slug" element={<ProtectedRoute><PageWrapper><EditPostPage posts={posts} onUpdatePost={handleUpdatePost} /></PageWrapper></ProtectedRoute>} />
                <Route path="/dashboard/new-event" element={<ProtectedRoute><PageWrapper><NewEventPage onAddEvent={handleAddEvent} /></PageWrapper></ProtectedRoute>} />
                <Route path="/dashboard/edit-event/:id" element={<ProtectedRoute><PageWrapper><EditEventPage events={events} onUpdateEvent={handleUpdateEvent} /></PageWrapper></ProtectedRoute>} />
                <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </HashRouter>
  );
};

export default App;