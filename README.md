# Personal Travel & Photo Blog

Advanced Databases (NoSQL) – Final Project

---

## Project Overview

This project is a full-stack web application developed using **Node.js, Express, and MongoDB (NoSQL)**.

The system allows users to:

- Register and authenticate securely
- Create travel blog posts
- Add photos and tags
- Like posts
- Comment on posts
- View analytical statistics

The application demonstrates advanced MongoDB data modeling, aggregation pipelines, indexing strategies, and REST API design.

---

## System Architecture

### Frontend

- HTML
- CSS
- Vanilla JavaScript

### Backend

- Node.js
- Express.js
- Mongoose ODM

### Database

- MongoDB

### Authentication

- JWT (JSON Web Tokens)
- Password hashing using bcrypt

---

## Database Design

### Collections

### Users

Fields:

- `name`
- `email` (unique)
- `password` (hashed)
- `role`
- `timestamps`

### Posts

Fields:

- `authorId` (reference to Users)
- `title`
- `description`
- `country`
- `tags` (embedded array)
- `photos` (embedded array)
- `likesCount`
- `timestamps`

### Comments

Fields:

- `postId` (reference to Posts)
- `authorId` (reference to Users)
- `text`
- `timestamps`

### Likes

Fields:

- `postId`
- `userId`
- `timestamps`

---

## Data Modeling Strategy

### Embedded Fields

- `tags`
- `photos`

### Referenced Fields

- `authorId`
- `postId`
- `userId`

This hybrid modeling approach ensures scalability, data consistency, and efficient querying.

---

## REST API Endpoints

### Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`

### Posts

- `POST /api/posts`
- `GET /api/posts`
- `GET /api/posts/:id`
- `PUT /api/posts/:id`
- `DELETE /api/posts/:id`

### Advanced Update Operations

- `PUT /api/posts/:id/add-tag` ($push)
- `PUT /api/posts/:id/remove-tag` ($pull)

### Likes

- `POST /api/posts/:postId/like`
- `DELETE /api/posts/:postId/unlike`

### Comments

- `POST /api/posts/:postId/comments`
- `GET /api/posts/:postId/comments`
- `DELETE /api/posts/comment/:id`

### Aggregation Endpoints

- `GET /api/posts/stats/top-liked`
- `GET /api/posts/stats/popular-countries`
- `GET /api/posts/stats/posts-per-user`

---

## Aggregation Pipelines

### Top 5 Most Liked Posts

Stages used:

- `$sort`
- `$limit`
- `$lookup`
- `$unwind`
- `$project`

### Most Popular Countries

Stages used:

- `$group`
- `$sum`
- `$sort`
- `$project`

### Posts Per User

Stages used:

- `$group`
- `$lookup`
- `$unwind`
- `$project`
- `$sort`

---

## Advanced MongoDB Features Used

- `$set`
- `$inc`
- `$push`
- `$pull`
- `$group`
- `$lookup`
- `$project`
- `$sort`
- `$limit`
- Compound indexes
- Unique index
- Aggregation framework

---

## Indexing Strategy

- Posts: `{ country: 1, createdAt: -1 }`
- Likes: `{ postId: 1, userId: 1 }` (unique)
- Comments: `{ postId: 1, createdAt: -1 }`
- Users: unique index on email

Indexes improve filtering performance, sorting performance, and duplicate prevention.

---

## Security Implementation

- JWT-based authentication
- Password hashing using bcrypt
- Protected routes using middleware
- Authorization checks (only content owner can modify resources)
- Unique index to prevent duplicate likes

---

## Frontend Pages

1. Login / Register
2. Posts Feed
3. Post Details (likes and comments)
4. Create Post

---

## How to Run the Project

Install dependencies:

```bash
npm install
```

Run the server:
npm run dev

Open in browser:
http://localhost:5001

Course Requirements Covered
• Web application
• Backend and frontend implementation
• MongoDB as primary database
• Multiple collections
• Embedded and referenced data models
• Full CRUD functionality
• Advanced update operators
• Multi-stage aggregation pipelines
• Compound indexing
• Authentication and authorization

⸻

Author

Name: Nurbek Yerbulekov
Course: Advanced Databases (NoSQL)
Project Type: Final Assessment
