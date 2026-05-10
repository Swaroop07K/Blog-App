# CloudBlog Platform

A complete, production-ready cloud-based blog platform built with **Next.js 14**, **Supabase**, and **Tailwind CSS**.

## Features

- **Full Auth**: Secure authentication via Supabase Auth (Email & Google).
- **Global Middleware**: Protection for dashboard routes.
- **Dynamic Content**: Markdown rendering with syntax highlighting.
- **Admin Dashboard**: Manage posts, comments, and profile settings.
- **Search & Filter**: Find articles by keywords or tags.
- **Responsive Design**: Mobile-first architecture using Tailwind CSS.
- **SQL Schema**: Complete Postgres schema with Row Level Security (RLS).

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database/Auth**: Supabase
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Motion
- **Markdown**: React Markdown

## Setup

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Run the SQL schema in `database/schema.sql` in the Supabase SQL Editor.
3. Configure your environment variables in `.env.local` (see `.env.local.example`).
4. Install dependencies: `npm install`.
5. Run the development server: `npm run dev`.

## License

MIT
