# TPM_BE_MiniProject2_SAMPLE

**What this contains**
- A Node.js + Express backend using Prisma (Postgres) with two models: `User` and `Post` (1-to-many)
- Full CRUD for Users and Posts
- Image upload for Posts using `multer`, storing files in `/uploads` and saving the filename/path to DB
- Seeder to generate dummy data (20 posts + users)
- .env.example and instructions to run locally / deploy

**I implemented everything from the project PDF except requirement #4 (HTML views).**

## Quick setup (copy these files into your GitHub repository)

1. Install dependencies:
```bash
npm install
```

2. Create a Postgres database and set `DATABASE_URL` in a `.env` file (see `.env.example`).

3. Generate Prisma client & run migrations:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

4. Seed database:
```bash
node prisma/seed.js
```

5. Start server:
```bash
npm run dev
# or
npm start
```

The server listens on `http://localhost:3000` by default.

## API (examples)

- `POST /api/users` - create user
- `GET /api/users` - list users
- `GET /api/users/:id` - get user
- `PUT /api/users/:id` - update user
- `DELETE /api/users/:id` - delete user

- `POST /api/posts` - create post (multipart/form-data: `title`, `content`, `userId`, `image`)
- `GET /api/posts` - list posts (supports `?page=&limit=`)
- `GET /api/posts/:id` - get post
- `PUT /api/posts/:id` - update post (use multipart/form-data to update image)
- `DELETE /api/posts/:id` - delete post (also deletes image file)

## Notes
- This sample uses Postgres (update `schema.prisma` if you want MySQL).
- The `uploads/` folder is included with a `.gitkeep`.
- Adjust seed data as needed.
