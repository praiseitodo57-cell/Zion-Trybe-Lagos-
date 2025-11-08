
# Zion Trybe - Modern Church Website

This is a professional, responsive, and feature-rich church website built with React, TypeScript, and Tailwind CSS. It's designed to be a warm and inviting digital home for the Zion Trybe community, featuring dynamic content management for events and blog posts, sermon integration, and administrative tools.

## ✨ Features

- **Modern & Responsive Design**: A beautiful and accessible user experience on any device.
- **Content Management System (CMS)**: Logged-in administrators can create, edit, and delete blog posts and events directly from the website.
- **Dynamic Pages**:
    - **Home**: A welcoming hero section and service information.
    - **About**: Church vision, history, and leadership profiles.
    - **Events**: A browsable list of upcoming events with admin management.
    - **Sermons**: Fetches and displays the latest sermons directly from a YouTube channel.
    - **Blog**: A full-featured blog with a search function and detailed post pages.
    - **Departments**: Information about various church departments and how to get involved.
    - **Contact & Appointments**: Forms that save submissions to a database and send email notifications.
- **Backend Integration**: Powered by Supabase for database storage, authentication, and file hosting.
- **Email Notifications**: Uses EmailJS to notify staff of new appointments and contact form submissions.
- **Data Visualization**: A simple analytics page to display church growth metrics.
- **Authentication**: Secure login for administrators to access protected routes and content management features.

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, React Router
- **Styling**: Tailwind CSS
- **Backend & Database**: Supabase (PostgreSQL, Auth, Storage)
- **Email Service**: EmailJS
- **Data Fetching**: YouTube Data API v3
- **Charts**: Recharts

---

## 🚀 Getting Started Locally

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- An npm package manager (npm, yarn, or pnpm)

### 1. Download the Project

Download the project files from AI Studio and unzip them into a folder on your computer.

### 2. Install Dependencies

Open a terminal in the project's root folder and run:
```bash
npm install
```

### 3. Configure Environment Variables

This project requires credentials for Supabase and EmailJS to function correctly. The code is already set up to use these, but you'll need to provide your actual keys.

- **Rename the files:** In the project root, you'll find files like `supabase.example.ts` and `emailService.example.ts`. Rename them by removing the `.example` part (e.g., `supabase.ts`, `emailService.ts`).
- **Update the credentials:** Open the newly renamed files and replace the placeholder credentials with your own, which you will get from the setup steps below.

**Note:** For security, it's best practice to use a `.env` file for these keys. However, to keep this project simple and runnable without a build tool like Vite or Create React App, the keys are placed directly in the service files.

---

## ⚙️ Service Configuration (Crucial Steps)

You must set up Supabase and EmailJS accounts for the application to be fully functional.

### A. Supabase Setup (Database, Auth, Storage)

1.  **Create a Supabase Project**: Go to [supabase.com](https://supabase.com/), create a free account, and start a new project.
2.  **Get API Credentials**: In your Supabase project dashboard, go to **Project Settings > API**. Copy the **Project URL** and the **anon public key**. Paste these into the `services/supabase.ts` file.
3.  **Run the Database Schema Script**:
    - Go to the **SQL Editor** in your Supabase dashboard.
    - Click **+ New query**.
    - Go to the `services/supabase.ts` file in this project.
    - Copy the entire SQL script found in the large comment block at the bottom of the file.
    - Paste this script into the Supabase SQL Editor and click **RUN**.
    - This will create all the necessary tables (`posts`, `events`, `contacts`, `appointments`), storage buckets (`blog-images`, `event-images`), and security policies.
4.  **Create an Admin User**:
    - Go to the **Authentication** tab in Supabase.
    - Click **Add user** and create a new user with an email and a secure password. This will be your login for the admin dashboard on the website.

### B. EmailJS Setup (Email Notifications)

1.  **Create an EmailJS Account**: Go to [emailjs.com](https://emailjs.com/) and sign up for a free account.
2.  **Add an Email Service**:
    - In your EmailJS dashboard, go to **Email Services** and click **Add New Service**.
    - Choose your email provider (e.g., Gmail) and follow the steps to connect it.
    - Copy the **Service ID** and paste it into the `services/emailService.ts` file.
3.  **Create Email Templates**: You need two templates.
    - Go to **Email Templates** and click **Create New Template**.
    - **Appointment Template**:
        - **ID**: `template_dgvqler` (or your custom ID). Paste this ID into `services/emailService.ts`.
        - **Settings > Reply-To**: Set to `{{email}}`.
        - **Content**: Use the HTML provided in the comment block within `services/emailService.ts` for the appointment email.
    - **Contact Form Template**:
        - **ID**: `template_r60s9bf` (or your custom ID). Paste this ID into `services/emailService.ts`.
        - **Settings > Reply-To**: Set to `{{email}}`.
        - **Content**: Use the HTML provided in the comment block within `services/emailService.ts` for the contact email.
4.  **Get Public Key**: In your EmailJS dashboard, go to **Account > API Keys**. Copy your **Public Key** and paste it into `services/emailService.ts`.

---

## 📜 Running the Project Locally

Since this is a simple React project without a build step, you can run it by opening the `index.html` file in your browser. For best results, use a local server to avoid issues with file paths.

A simple way to do this is with the `serve` package:

1.  **Install `serve` globally:**
    ```bash
    npm install -g serve
    ```
2.  **Run the server from your project root:**
    ```bash
    serve -s .
    ```
    This will start a local server, and you can open the provided URL (usually `http://localhost:3000`) in your browser.

## 📁 Project Structure

```
/
├── components/      # Reusable React components (Header, Footer, etc.)
├── constants/       # Static data (leaders, fallback blog posts)
├── contexts/        # React Context providers (AuthContext)
├── pages/           # Page components for each route
├── services/        # Modules for external services (Supabase, EmailJS)
├── types/           # TypeScript type definitions
├── App.tsx          # Main application component with routing
├── index.html       # Main HTML file, includes Tailwind CSS CDN
├── index.tsx        # Entry point of the application
├── README.md        # This file
└── ...
```
