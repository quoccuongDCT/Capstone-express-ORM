# Image App Admin Dashboard - Setup Guide

## Overview

This is a complete content management system (CMS) admin dashboard for an image-sharing application. It includes:

- User management
- Image management with delete functionality
- Comment moderation
- Saved images tracking
- Complete REST API
- Authentication system
- Dark-themed professional UI

## Prerequisites

- Node.js 18+ installed
- MySQL database running on Docker or local machine
- Docker (for running MySQL container)

## Database Setup

### Using Docker

Run MySQL in a Docker container:

```bash
docker run --name mysql_node_52 \
  -e MYSQL_ROOT_PASSWORD=1234 \
  -p 3307:3306 \
  -d mysql:latest
```

### Manual MySQL Setup

1. Start your MySQL server
2. Create the database and tables using the provided schema:

```sql
CREATE DATABASE image_app;
USE image_app;

CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    avatar_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE images (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    image_url VARCHAR(255) NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_images_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE comments (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    content TEXT NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL,
    image_id BIGINT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_comments_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_comments_image FOREIGN KEY (image_id) REFERENCES images(id) ON DELETE CASCADE
);

CREATE TABLE image_saves (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    image_id BIGINT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_saves_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_saves_image FOREIGN KEY (image_id) REFERENCES images(id) ON DELETE CASCADE,
    CONSTRAINT unique_user_image UNIQUE (user_id, image_id)
);

CREATE INDEX idx_images_user ON images(user_id);
CREATE INDEX idx_comments_image ON comments(image_id);
CREATE INDEX idx_saves_user ON image_saves(user_id);

-- Insert sample data
INSERT INTO users (name, email, password)
VALUES ('Test User', 'test@gmail.com', 'hashed_password_here');

INSERT INTO images (title, image_url, user_id)
VALUES ('Sample Image', 'https://example.com/image.jpg', 1);
```

## Project Setup

1. Install dependencies:
```bash
npm install
```

2. Update database connection if needed:
   - Edit `/lib/db.ts` to change MySQL host, port, or credentials
   - Default: `localhost:3307`, user: `root`, password: `1234`

3. Start the development server:
```bash
npm run dev
```

4. Open http://localhost:3000 in your browser

## Access the Admin Dashboard

1. **Homepage**: http://localhost:3000
   - View API documentation
   - Access admin dashboard

2. **Admin Dashboard**: http://localhost:3000/admin
   - Dashboard with statistics
   - Image management
   - User management
   - Comments monitoring
   - Saved images tracking

### Admin Login Credentials (Demo)

- **Email**: admin@example.com
- **Password**: admin123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/admin-login` - Admin login

### Images
- `GET /api/images` - List all images
- `GET /api/images?search=keyword` - Search images by title
- `POST /api/images` - Upload new image
- `GET /api/images/[id]` - Get image details
- `DELETE /api/images/[id]` - Delete image
- `GET /api/images/[id]/comments` - Get image comments
- `POST /api/images/[id]/comments` - Add comment to image
- `POST /api/images/[id]/saves` - Save image
- `DELETE /api/images/[id]/saves` - Unsave image

### Users
- `GET /api/users` - List all users
- `GET /api/users/[id]` - Get user details
- `GET /api/users/[id]?type=created` - Get user's created images
- `GET /api/users/[id]?type=saved` - Get user's saved images

## Features

### Dashboard
- Real-time statistics (users, images, comments, saves)
- System status monitoring
- Quick action guide

### Image Management
- View all uploaded images with thumbnails
- Search images by title
- Delete images
- View image creator information
- Track creation dates

### User Management
- View all registered users
- Monitor user join dates
- Track user status

### Comments Management
- Monitor all user comments
- View comment authors and content
- Track comment timestamps

### Saves Management
- Track all saved images
- View save relationships
- Monitor user bookmarks

## Project Structure

```
/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   ├── images/
│   │   └── users/
│   ├── admin/
│   │   ├── page.tsx (Dashboard)
│   │   ├── images/page.tsx
│   │   ├── users/page.tsx
│   │   ├── comments/page.tsx
│   │   ├── saves/page.tsx
│   │   └── login/page.tsx
│   ├── layout.tsx
│   ├── page.tsx (Homepage)
│   └── globals.css
├── components/
│   └── admin/
│       └── sidebar.tsx
├── lib/
│   ├── db.ts (Database connection)
│   ├── auth.ts (Authentication)
│   └── utils.ts
└── package.json
```

## Technologies Used

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui
- **Database**: MySQL 8+
- **Authentication**: Custom session-based with bcryptjs
- **UI Components**: Radix UI, Lucide Icons

## Security Notes

- Passwords are hashed using bcryptjs
- Admin credentials are hardcoded for demo (use database in production)
- Sessions use HTTP-only cookies
- CSRF protection via Next.js built-in
- Input validation on API endpoints
- SQL injection prevention via parameterized queries

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running on port 3307
- Check credentials in `/lib/db.ts`
- Verify database `image_app` exists

### Images Not Loading
- Check image URLs are valid and accessible
- Ensure image_url field in database contains full URLs

### Admin Login Not Working
- Use demo credentials: `admin@example.com` / `admin123`
- Clear browser cookies and try again

## Production Deployment

1. Set environment variables for database credentials
2. Update MySQL connection to use production database
3. Implement proper admin user management in database
4. Enable HTTPS
5. Configure CORS properly
6. Add rate limiting
7. Implement proper logging

## Next Steps

- Add user authentication to frontend
- Implement image upload functionality
- Add comment moderation queue
- Create user activity logs
- Add export functionality for reports
- Implement real-time updates using WebSockets
