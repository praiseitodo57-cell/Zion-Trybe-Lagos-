export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  youtubeVideoId: string;
  thumbnailUrl: string;
}

export interface Event {
  id: number;
  created_at: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  imageUrl: string;
}

export interface BlogPost {
  id: number;
  created_at: string;
  slug: string;
  title: string;
  author: string;
  summary: string;
  imageUrl: string;
  content: string; 
  tags: string[];
}

export interface Leader {
    id: number;
    name: string;
    role: string;
    bio: string;
    imageUrl: string;
}

export interface Appointment {
    id: number;
    created_at: string;
    name: string;
    email: string;
    phone?: string;
    date: string;
    message: string;
}

export interface Contact {
    id: number;
    created_at: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    interest?: string;
    department?: string;
}