## 🚀 Deployment

- GitHub Repository: https://github.com/shamsul756/-EventHive
- Live API: https://event-hive-chi-ashen.vercel.app/

For Vercel deployments, configure `DATABASE_URL` and `JWT_SECRET` in the
project's Environment Variables settings, then redeploy. `vercel.json` routes
requests to the Express application in `src/app.ts`.

## 🎤 Technical Interview Video

question 1 : https://drive.google.com/file/d/1VMVGiSoq7uiWuzq9VlQlCy5h4WmKfTmG/view?usp=drive_link

question 2 : https://drive.google.com/file/d/1iO9ST_PcCLM_3-EIj5jj5gy1zi-vep1h/view?usp=sharing 
## 👨‍💻 Author

**Shamsul**

GitHub: [@shamsul756](https://github.com/shamsul756)

---
# 🎉 EventHive – Event & Ticket Booking Platform

EventHive is a scalable backend application for managing community events and ticket bookings. It provides secure authentication, role-based access control, event management, and booking functionality.

## 🚀 Features

- User registration and login with JWT authentication.
- Password hashing using bcrypt.
- Role-based access control (Attendee & Organizer).
- Create, update, delete, and browse events.
- Search events by title and description.
- Book event tickets with automatic price calculation.
- Automatic seat availability management.
- View personal booking history.
- Cancel bookings and restore available seats.
- Centralized error handling.
- PostgreSQL database with parameterized SQL queries.

## 🛠️ Technologies Used

- Node.js
- TypeScript
- Express.js 5
- PostgreSQL
- Native `pg` driver
- JWT (jsonwebtoken)
- bcrypt


## 📂 Project Structure

```text
src/
├── config/
│   ├── db.ts
│   └── env.ts
├── middleware/
│   ├── auth.middleware.ts
│   └── error.middleware.ts
├── modules/
│   ├── auth/
│   ├── event/
│   └── booking/
├── utils/
├── app.ts
└── server.ts
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/shamsul756/-EventHive.git
```

**2. Navigate to the project directory**

```bash
cd -EventHive
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory:

```env
PORT=5000
DATABASE_URL=your_postgresql_database_url
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

**5. Run the development server**

```bash
npm run dev
```

## 🌐 API Endpoints

Base URL: `/api/v1`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Register a user |
| POST | `/auth/login` | Login user |
| POST | `/events` | Create an event |
| GET | `/events` | Get all events |
| GET | `/events/:id` | Get event details |
| PATCH | `/events/:id` | Update an event |
| DELETE | `/events/:id` | Delete an event |
| POST | `/bookings` | Book event tickets |
| GET | `/bookings` | Get user bookings |
| PATCH | `/bookings/:id/cancel` | Cancel a booking |

## 🔐 User Roles

**Attendee**
- Browse and search events.
- Book tickets.
- View booking history.
- Cancel own bookings.

**Organizer**
- All attendee permissions except booking own events.
- Create and manage own events.

## 🗄️ Database

EventHive uses PostgreSQL with three main tables:

- `users` – Stores user information and roles.
- `events` – Stores event details and seat availability.
- `bookings` – Stores ticket booking information.

All database operations use parameterized SQL queries for security.




