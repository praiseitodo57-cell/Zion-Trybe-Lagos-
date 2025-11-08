import { createClient, SupabaseClient, Session, AuthError } from '@supabase/supabase-js';
import { BlogPost, Appointment, Contact, Event } from '../types';

// ✅ Your actual Supabase credentials
const supabaseUrl = 'https://ianhxdlupkuivbvqjaej.supabase.co';
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlhbmh4ZGx1cGt1aXZidnFqYWVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3NjYxMzMsImV4cCI6MjA3NjM0MjEzM30.8JHN4D_xgXfkl43ImTbdJCqkd5bqUMurSdamv8zbsKY';

// ✅ Initialize Supabase client
export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

// ✅ Test your Supabase connection once on load
(async () => {
  try {
    const { data, error } = await supabase.from('posts').select('*', { head: true, count: 'exact' });
    if (error) {
      console.error('❌ Supabase connection test failed:', error);
    } else {
      console.log('✅ Supabase connection successful.');
    }
  } catch (err) {
    console.error('❌ Unexpected Supabase test error:', err);
  }
})();

/**
 * Fetches all blog posts from the Supabase 'posts' table.
 * @returns A promise that resolves to an array of blog posts.
 */
export const getPosts = async (): Promise<BlogPost[]> => {
  try {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Error fetching posts:', error);
      return [];
    }
    
    // Map snake_case from db to camelCase in app for consistency.
    return (data || []).map((post: any) => ({
      id: post.id,
      created_at: post.created_at,
      slug: post.slug,
      title: post.title,
      author: post.author,
      summary: post.summary,
      imageUrl: post.image_url,
      content: post.content,
      tags: post.tags,
    }));
  } catch (err) {
    console.error('❌ Unexpected error fetching posts:', err);
    return [];
  }
};

/**
 * Adds a new blog post to the Supabase 'posts' table.
 * @param post The new post data to be inserted.
 * @returns The data of the newly created post.
 */
export const addPost = async (post: Omit<BlogPost, 'id' | 'created_at'>) => {
  try {
    // Map camelCase from app to snake_case in db
    const { imageUrl, ...rest } = post;
    const postToInsert = {
        ...rest,
        image_url: imageUrl,
    };

    const { data, error } = await supabase
      .from('posts')
      .insert([postToInsert])
      .select()
      .single();

    if (error) {
      console.error('❌ Error adding post:', error);
      throw new Error('Failed to add post.');
    }
    
    // Map response back to camelCase for consistency
    const { image_url, ...restOfData } = data;
    return {
        ...restOfData,
        imageUrl: image_url
    };
  } catch (err) {
    console.error('❌ Unexpected error adding post:', err);
    throw err;
  }
};

/**
 * Updates an existing blog post in the Supabase 'posts' table.
 * @param postId The ID of the post to update.
 * @param post The updated post data.
 * @returns The data of the updated post.
 */
export const updatePost = async (postId: number, post: Partial<Omit<BlogPost, 'id' | 'created_at'>>) => {
  try {
    // Map camelCase from app to snake_case in db
    const { imageUrl, ...rest } = post;
    const postToUpdate: { [key: string]: any } = { ...rest };
    if (imageUrl) {
        postToUpdate.image_url = imageUrl;
    }

    const { data, error } = await supabase
      .from('posts')
      .update(postToUpdate)
      .eq('id', postId)
      .select()
      .single();

    if (error) {
      console.error('❌ Error updating post:', error);
      throw new Error('Failed to update post.');
    }
    
    // Map response back to camelCase for consistency
    const { image_url, ...restOfData } = data;
    return {
        ...restOfData,
        imageUrl: image_url
    };
  } catch (err) {
    console.error('❌ Unexpected error updating post:', err);
    throw err;
  }
};

/**
 * Deletes a blog post from the Supabase 'posts' table.
 * @param postId The ID of the post to delete.
 */
export const deletePost = async (postId: number) => {
  try {
    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', postId);

    if (error) {
      console.error('❌ Error deleting post:', error);
      throw new Error('Failed to delete post.');
    }
  } catch (err) {
    console.error('❌ Unexpected error deleting post:', err);
    throw err;
  }
};

/**
 * Uploads a blog post image to Supabase Storage.
 * @param file The image file to upload.
 * @returns The public URL of the uploaded image.
 */
export const uploadPostImage = async (file: File): Promise<string> => {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}-${Date.now()}.${fileExt}`;
    const filePath = `public/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('blog-images')
      .upload(filePath, file);

    if (uploadError) {
      console.error('❌ Error uploading image:', uploadError);
      throw new Error('Failed to upload image.');
    }

    const { data } = supabase.storage
      .from('blog-images')
      .getPublicUrl(filePath);

    if (!data.publicUrl) {
      throw new Error('Could not get public URL for the uploaded image.');
    }

    return data.publicUrl;
  } catch (err) {
    console.error('❌ Unexpected error uploading image:', err);
    throw err;
  }
};

/**
 * Fetches all events from the Supabase 'events' table.
 * @returns A promise that resolves to an array of events.
 */
export const getEvents = async (): Promise<Event[]> => {
  try {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Error fetching events:', error);
      return [];
    }
    
    // Map snake_case from db to camelCase in app.
    return (data || []).map((event: any) => ({
      id: event.id,
      created_at: event.created_at,
      title: event.title,
      date: event.date,
      time: event.time,
      location: event.location,
      description: event.description,
      imageUrl: event.image_url,
    }));
  } catch (err) {
    console.error('❌ Unexpected error fetching events:', err);
    return [];
  }
};

/**
 * Adds a new event to the Supabase 'events' table.
 * @param event The new event data to be inserted.
 * @returns The data of the newly created event.
 */
export const addEvent = async (event: Omit<Event, 'id' | 'created_at'>) => {
  try {
    const { imageUrl, ...rest } = event;
    const eventToInsert = { ...rest, image_url: imageUrl };

    const { data, error } = await supabase
      .from('events')
      .insert([eventToInsert])
      .select()
      .single();

    if (error) throw error;
    
    const { image_url, ...restOfData } = data;
    return { ...restOfData, imageUrl: image_url };
  } catch (err) {
    console.error('❌ Unexpected error adding event:', err);
    throw err;
  }
};

/**
 * Updates an existing event in the Supabase 'events' table.
 * @param eventId The ID of the event to update.
 * @param event The updated event data.
 * @returns The data of the updated event.
 */
export const updateEvent = async (eventId: number, event: Partial<Omit<Event, 'id' | 'created_at'>>) => {
  try {
    const { imageUrl, ...rest } = event;
    const eventToUpdate: { [key: string]: any } = { ...rest };
    if (imageUrl) eventToUpdate.image_url = imageUrl;

    const { data, error } = await supabase
      .from('events')
      .update(eventToUpdate)
      .eq('id', eventId)
      .select()
      .single();

    if (error) throw error;
    
    const { image_url, ...restOfData } = data;
    return { ...restOfData, imageUrl: image_url };
  } catch (err) {
    console.error('❌ Unexpected error updating event:', err);
    throw err;
  }
};

/**
 * Deletes an event from the Supabase 'events' table.
 * @param eventId The ID of the event to delete.
 */
export const deleteEvent = async (eventId: number) => {
  try {
    const { error } = await supabase.from('events').delete().eq('id', eventId);
    if (error) throw error;
  } catch (err) {
    console.error('❌ Unexpected error deleting event:', err);
    throw err;
  }
};

/**
 * Uploads an event image to Supabase Storage.
 * @param file The image file to upload.
 * @returns The public URL of the uploaded image.
 */
export const uploadEventImage = async (file: File): Promise<string> => {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}-${Date.now()}.${fileExt}`;
    const filePath = `public/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('event-images')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from('event-images').getPublicUrl(filePath);
    if (!data.publicUrl) throw new Error('Could not get public URL for the event image.');

    return data.publicUrl;
  } catch (err) {
    console.error('❌ Unexpected error uploading event image:', err);
    throw err;
  }
};

/**
 * Adds a new appointment to the Supabase 'appointments' table.
 * @param appointment The new appointment data to be inserted.
 * @returns The data of the newly created appointment.
 */
export const addAppointment = async (appointment: Omit<Appointment, 'id' | 'created_at'>) => {
    try {
        const { data, error } = await supabase
            .from('appointments')
            .insert([appointment])
            .select()
            .single();

        if (error) {
            console.error('❌ Error adding appointment:', error);
            throw new Error('Failed to add appointment.');
        }

        return data;
    } catch (err) {
        console.error('❌ Unexpected error adding appointment:', err);
        throw err;
    }
};

/**
 * Adds a new contact message to the Supabase 'contacts' table.
 * @param message The new contact message data to be inserted.
 * @returns The data of the newly created contact message.
 */
export const addContact = async (message: Omit<Contact, 'id' | 'created_at'>) => {
    try {
        const { data, error } = await supabase
            .from('contacts')
            .insert([message])
            .select()
            .single();

        if (error) {
            console.error('❌ Error adding contact message:', error);
            throw new Error('Failed to add contact message.');
        }

        return data;
    } catch (err) {
        console.error('❌ Unexpected error adding contact message:', err);
        throw err;
    }
};

/*
--------------------------------------------------------------------------------------
-- 🚨 ATTENTION: PLEASE RUN THIS SCRIPT FOR FULL EVENT & BLOG MANAGEMENT 🚨
-- ✅ FINAL SUPABASE SCHEMA SCRIPT (v8.0 - Adds Event Management)
--------------------------------------------------------------------------------------
-- INSTRUCTIONS:
-- This script will create a new 'events' table, a new 'event-images' storage bucket,
-- and all the necessary security policies to allow logged-in users to manage events.
--
-- 1. Go to the "SQL Editor" in your Supabase dashboard.
-- 2. Click "+ New query".
-- 3. Copy the ENTIRE script below and paste it into the editor.
-- 4. Click "RUN".
--
-- This script is safe to run multiple times. It will update your database and storage
-- without deleting any of your existing data.
--------------------------------------------------------------------------------------

-- =====================================================
-- BLOG IMAGES STORAGE (No changes)
-- =====================================================
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

drop policy if exists "Allow public read access" on storage.objects;
create policy "Allow public read access" on storage.objects for select
to anon
using ( bucket_id = 'blog-images' );

drop policy if exists "Allow authenticated uploads" on storage.objects;
create policy "Allow authenticated uploads" on storage.objects for insert
to authenticated
with check ( bucket_id = 'blog-images' );

drop policy if exists "Allow authenticated updates" on storage.objects;
create policy "Allow authenticated updates" on storage.objects for update
to authenticated
using ( bucket_id = 'blog-images' );

drop policy if exists "Allow authenticated deletes" on storage.objects;
create policy "Allow authenticated deletes" on storage.objects for delete
to authenticated
using ( bucket_id = 'blog-images' );

-- =====================================================
-- EVENT IMAGES STORAGE (NEW)
-- =====================================================
insert into storage.buckets (id, name, public)
values ('event-images', 'event-images', true)
on conflict (id) do nothing;

drop policy if exists "Allow public read access for events" on storage.objects;
create policy "Allow public read access for events" on storage.objects for select
to anon
using ( bucket_id = 'event-images' );

drop policy if exists "Allow authenticated event image uploads" on storage.objects;
create policy "Allow authenticated event image uploads" on storage.objects for insert
to authenticated
with check ( bucket_id = 'event-images' );

drop policy if exists "Allow authenticated event image updates" on storage.objects;
create policy "Allow authenticated event image updates" on storage.objects for update
to authenticated
using ( bucket_id = 'event-images' );

drop policy if exists "Allow authenticated event image deletes" on storage.objects;
create policy "Allow authenticated event image deletes" on storage.objects for delete
to authenticated
using ( bucket_id = 'event-images' );

-- =====================================================
-- POSTS TABLE (No changes from previous version)
-- =====================================================
create table if not exists public.posts (
  id bigint generated always as identity primary key,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  slug text unique,
  title text not null,
  author text,
  summary text,
  image_url text,
  content text,
  tags text[]
);
alter table public.posts enable row level security;
drop policy if exists "Allow anonymous read access" on public.posts;
create policy "Allow anonymous read access" on public.posts
for select using (true);
drop policy if exists "Allow authenticated insert" on public.posts;
create policy "Allow authenticated insert" on public.posts
for insert to authenticated with check (true);
drop policy if exists "Allow authenticated update" on public.posts;
create policy "Allow authenticated update" on public.posts
for update to authenticated using (true) with check (true);
drop policy if exists "Allow authenticated delete" on public.posts;
create policy "Allow authenticated delete" on public.posts
for delete to authenticated using (true);

-- =====================================================
-- EVENTS TABLE (NEW)
-- =====================================================
create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  title text not null,
  date text not null,
  time text not null,
  location text,
  description text,
  image_url text
);
alter table public.events enable row level security;
-- READ: Allow everyone to read events.
drop policy if exists "Allow anonymous read access for events" on public.events;
create policy "Allow anonymous read access for events" on public.events
for select using (true);

-- CREATE: Allow logged-in users to create events.
drop policy if exists "Allow authenticated insert for events" on public.events;
create policy "Allow authenticated insert for events" on public.events
for insert to authenticated with check (true);

-- UPDATE: Allow logged-in users to update events.
drop policy if exists "Allow authenticated update for events" on public.events;
create policy "Allow authenticated update for events" on public.events
for update to authenticated using (true) with check (true);

-- DELETE: Allow logged-in users to delete events.
drop policy if exists "Allow authenticated delete for events" on public.events;
create policy "Allow authenticated delete for events" on public.events
for delete to authenticated using (true);

-- =====================================================
-- APPOINTMENTS TABLE (No changes)
-- =====================================================
create table if not exists public.appointments (
  id bigint generated always as identity primary key,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  name text not null,
  email text,
  phone text,
  date timestamptz,
  message text
);
alter table public.appointments enable row level security;
drop policy if exists "Allow all insert" on public.appointments;
create policy "Allow all insert" on public.appointments
for insert with check (true);

-- =====================================================
-- CONTACTS TABLE (No changes)
-- =====================================================
create table if not exists public.contacts (
  id bigint generated always as identity primary key,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  name text not null,
  email text,
  subject text,
  message text,
  interest text,
  department text
);
alter table public.contacts enable row level security;
drop policy if exists "Allow all insert" on public.contacts;
create policy "Allow all insert" on public.contacts
for insert with check (true);

*/