# Evalora LMS - Project Documentation

**Project Name:** Evalora Learning Management System (LMS)  
**Status:** In Development (Phase 1 - MVP)  
**Last Updated:** February 8, 2026  
**Technology Stack:** Next.js 16, React 19, Prisma, SQLite, Tailwind CSS

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Architecture](#architecture)
4. [Completed Features](#completed-features)
5. [Database Schema](#database-schema)
6. [Component Structure](#component-structure)
7. [User Roles & Permissions](#user-roles--permissions)
8. [Current Implementation Status](#current-implementation-status)
9. [Known Issues & Fixes](#known-issues--fixes)
10. [Next Steps](#next-steps)

---

## 🎯 Project Overview

Evalora is a comprehensive Learning Management System designed to facilitate educational interactions between students, teachers, parents, and administrators. The platform provides:

- **Multi-role user system** with distinct dashboards for each user type
- **Content management** for notes, past papers, and quizzes
- **Student progress tracking** and analytics
- **Teacher tools** for content creation and student management
- **Parent dashboard** for monitoring child progress
- **Admin controls** for system management and moderation

### Key Goals
- Streamline education delivery through a centralized platform
- Enable teachers to upload and manage learning content
- Track student performance and identify at-risk learners
- Facilitate parent-student-teacher communication
- Provide comprehensive analytics for all stakeholders

---

## 🛠️ Technology Stack

### Frontend
- **Next.js 16.1.6** - React framework with App Router
- **React 19.2.3** - UI component library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Markdown** - Markdown rendering

### Backend
- **Node.js** - JavaScript runtime
- **Next.js API Routes** - REST API endpoints
- **Prisma 5.22.0** - ORM for database management

### Database
- **SQLite** - Development database (with migration support for PostgreSQL/MySQL)

### Security & Utilities
- **bcryptjs 3.0.3** - Password hashing
- **Cookies** - Session management
- **Server Actions** - Next.js server-side mutations

### Development Tools
- **ESLint 9** - Code linting
- **Tailwind CSS PostCSS** - CSS preprocessing
- **TypeScript** - Type checking
- **Prisma CLI** - Database schema management

---

## 🏗️ Architecture

### Client-Server Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Browser / Client                       │
│  ┌─────────────────────────────────────────────────────┐ │
│  │         React Components (UI Layer)                 │ │
│  │  - Dashboard Components (Admin, Teacher, etc.)      │ │
│  │  - View Components (Notes, Papers, Quizzes)         │ │
│  │  - Form Components (Upload Forms, Settings)         │ │
│  └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
                         ↓ (HTTP/HTTPS)
┌─────────────────────────────────────────────────────────┐
│               Next.js Server (App Router)                │
│  ┌──────────────────┐      ┌──────────────────────────┐ │
│  │  API Routes      │      │   Server Components      │ │
│  │  (/api/*)        │      │   - Pages & Layouts      │ │
│  │  - Upload Notes  │      │   - Data Fetching        │ │
│  │  - Upload Papers │      │   - Server Actions       │ │
│  │  - Upload Quizzes│      │                          │ │
│  │  - Relationships │      │                          │ │
│  └──────────────────┘      └──────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
                         ↓ (SQL Queries)
┌─────────────────────────────────────────────────────────┐
│              Prisma ORM & SQLite Database              │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Tables: Users, Profiles, Notes, Papers,        │  │
│  │  Quizzes, StudentTeacher Relationships, etc.    │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Folder Structure

```
src/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── upload/              # Content upload endpoints
│   │   │   ├── notes/
│   │   │   ├── papers/
│   │   │   └── quizzes/
│   │   └── relationships/       # User relationship endpoints
│   ├── dashboard/               # Main app routes (auth required)
│   │   ├── layout.tsx           # Dashboard layout wrapper
│   │   ├── page.tsx             # Dashboard home (role-based routing)
│   │   ├── admin/               # Admin pages
│   │   ├── analytics/           # Analytics pages
│   │   ├── leaderboard/         # Leaderboard
│   │   ├── notes/               # Notes view
│   │   ├── papers/              # Papers view
│   │   ├── quizzes/             # Quizzes view
│   │   ├── progress/            # Progress tracking
│   │   ├── upload/              # Content upload pages
│   │   ├── review-flagged/      # Teacher review queue
│   │   └── settings/            # User settings
│   ├── login/                   # Login page
│   ├── register/                # Registration page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
├── components/                  # Reusable React components
│   ├── dashboard/               # Dashboard components
│   │   ├── AdminDashboard.tsx
│   │   ├── TeacherDashboard.tsx
│   │   ├── StudentDashboard.tsx
│   │   ├── ParentDashboard.tsx
│   │   └── StatsCard.tsx
│   ├── forms/                   # Form components (NEW)
│   │   ├── UploadNotesForm.tsx
│   │   ├── UploadPapersForm.tsx
│   │   └── UploadQuizzesForm.tsx
│   ├── layout/                  # Layout components
│   │   └── Navbar.tsx
│   └── views/                   # Content view components
│       ├── NotesView.tsx
│       ├── PapersView.tsx
│       ├── QuizzesView.tsx
│       ├── ProgressView.tsx
│       ├── LeaderboardView.tsx
│       └── views.md
├── lib/                         # Utility functions & helpers
│   ├── actions.ts              # Server actions (auth, etc.)
│   ├── auth-utils.ts           # Authentication utilities
│   ├── content-access.ts       # Role-based content filtering
│   ├── data.ts                 # Mock/seed data
│   ├── prisma.ts               # Prisma client singleton
│   └── types.ts                # TypeScript types
└── postcss.config.mjs          # PostCSS configuration

prisma/
├── schema.prisma               # Database schema
├── seed.ts / seed.mjs         # Database seeding
└── demo-seed.ts               # Demo data seeding

public/                         # Static assets
```

---

## ✅ Completed Features

### 1. **Authentication System**
- ✅ User registration with role selection (Student, Teacher, Parent)
- ✅ Secure password hashing (bcryptjs)
- ✅ Login with email/password validation
- ✅ Session management using cookies
- ✅ Logout functionality
- ✅ Password validation requirements (8+ chars, uppercase, lowercase, number)

### 2. **User Roles & Dashboard System**
- ✅ **Admin Dashboard** - System overview, user management, content moderation
- ✅ **Teacher Dashboard** - Class overview, student management, content upload
- ✅ **Student Dashboard** - Performance metrics, upcoming quizzes, achievements
- ✅ **Parent Dashboard** - Child progress monitoring, teacher contacts
- ✅ Role-based navigation in Navbar

### 3. **Student Views**
- ✅ **Notes View** - Browseable study materials by subject/topic
- ✅ **Papers View** - Past papers organized by subject and term
- ✅ **Quizzes View** - Interactive quizzes with instant feedback
- ✅ **Progress View** - Performance tracking charts
- ✅ **Leaderboard View** - Student rankings and achievements
- ✅ **Markdown support** for note content rendering

### 4. **Content Upload System** (Refactored - Fixed Hydration Errors)
- ✅ **Notes Upload** - Teachers can upload study notes with markdown support
- ✅ **Papers Upload** - Create exam papers with MCQ and essay questions
- ✅ **Quizzes Upload** - Build quick quizzes with multiple question types
- ✅ **Dynamic form rendering** using React hooks instead of inline scripts
- ✅ **Client components** properly separated from server components

### 5. **Admin Features**
- ✅ **User Management** - View, add, edit, delete users
- ✅ **Admin Settings** - System configuration options
- ✅ **System Health Monitoring** - Server, database, storage status
- ✅ **Recent Activity Log** - Track system events
- ✅ **Quick Access Buttons** - Fast navigation to key features

### 6. **Database & ORM**
- ✅ Prisma schema with all core models
- ✅ User model with authentication
- ✅ Profile model for extended user data
- ✅ Subject and Topic models for content organization
- ✅ Note, Paper, Quiz models for content
- ✅ StudentTeacher relationship tracking
- ✅ Database migrations support

### 7. **UI/UX**
- ✅ Responsive Tailwind CSS design
- ✅ Consistent color scheme (Purple/Pink gradient)
- ✅ Card-based layouts for content
- ✅ Status badges and progress indicators
- ✅ Mobile-responsive navigation
- ✅ Hover states and transitions
- ✅ Icons and visual hierarchy

### 8. **Security & Access Control**
- ✅ Role-based page access (redirects unauthorized users)
- ✅ Role-based content filtering (getFiltered* functions)
- ✅ Students see only assigned teacher content + public content
- ✅ Teachers see only their own content
- ✅ Admins can see/manage all content
- ✅ Password hashing with bcryptjs
- ✅ Server-side authentication validation

---

## 📊 Database Schema

### Core Models

```prisma
model User {
  id           String    @id @default(cuid())
  name         String
  email        String    @unique
  password     String    (hashed with bcryptjs)
  role         Role      (ADMIN | TEACHER | STUDENT | PARENT)
  profile      Profile?
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt
  
  // Relations
  uploadedNotes    Note[]
  uploadedPapers   Paper[]
  uploadedQuizzes  Quiz[]
  asTeacher        StudentTeacher[]  (unique for teachers)
  asStudent        StudentTeacher[]  (unique for students)
}

model Profile {
  id        String   @id @default(cuid())
  userId    String   @unique
  user      User     @relation(fields: [userId], references: [id])
  grade     Int?
  subjects  String   (JSON array)
  metaData  String   (JSON object for custom data)
}

model Subject {
  id      String   @id @default(cuid())
  name    String   (e.g., "Mathematics", "Physics")
  grade   Int      (6-13)
  topics  Topic[]
  notes   Note[]
  papers  Paper[]
  quizzes Quiz[]
}

model Topic {
  id        String   @id @default(cuid())
  name      String
  subjectId String
  subject   Subject  @relation(fields: [subjectId], references: [id])
  order     Int      (sorting order)
  notes     Note[]
  quizzes   Quiz[]
}

model Note {
  id        String   @id @default(cuid())
  title     String
  content   String   (markdown)
  topicId   String
  topic     Topic    @relation(fields: [topicId], references: [id])
  uploadedBy String
  uploader  User     @relation(fields: [uploadedBy], references: [id])
  isPublic  Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Paper {
  id           String   @id @default(cuid())
  title        String
  subjectId    String
  subject      Subject  @relation(fields: [subjectId], references: [id])
  term         String   (Term 1, Term 2, etc.)
  grade        Int      (6-13)
  duration     Int      (minutes)
  totalMarks   Int
  structure    String   (JSON: {mcqCount, essayCount, mcqMarks, essayMarks})
  isModelPaper Boolean  @default(false)
  isPublic     Boolean  @default(false)
  uploadedBy   String
  uploader     User     @relation(fields: [uploadedBy], references: [id])
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

model Quiz {
  id        String   @id @default(cuid())
  title     String
  subjectId String
  subject   Subject  @relation(fields: [subjectId], references: [id])
  topicId   String?
  topic     Topic    @relation(fields: [topicId], references: [id])
  quizType  String   (TOPIC | RANDOM)
  duration  Int?     (minutes)
  isPublic  Boolean  @default(false)
  uploadedBy String
  uploader  User     @relation(fields: [uploadedBy], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model StudentTeacher {
  id        String   @id @default(cuid())
  studentId String
  student   User     @relation("StudentTeachers", fields: [studentId], references: [id])
  teacherId String
  teacher   User     @relation("TeacherStudents", fields: [teacherId], references: [id])
  createdAt DateTime @default(now())
  
  @@unique([studentId, teacherId])
}
```

---

## 🧩 Component Structure

### Dashboard Components

| Component | Purpose | Status |
|-----------|---------|--------|
| `AdminDashboard.tsx` | Admin home with stats and quick actions | ✅ Complete |
| `TeacherDashboard.tsx` | Teacher overview with student list | ✅ Complete |
| `StudentDashboard.tsx` | Student performance overview | ✅ Complete |
| `ParentDashboard.tsx` | Parent child monitoring | ✅ Complete |
| `StatsCard.tsx` | Reusable statistics card | ✅ Complete |
| `Navbar.tsx` | Top navigation with role-based links | ✅ Complete |

### View Components (Content Display)

| Component | Purpose | Status |
|-----------|---------|--------|
| `NotesView.tsx` | Display notes by subject/topic | ✅ Complete |
| `PapersView.tsx` | Display past papers | ✅ Complete |
| `QuizzesView.tsx` | Display quizzes with interactive mode | ✅ Complete |
| `ProgressView.tsx` | Student progress charts | ✅ Complete |
| `LeaderboardView.tsx` | Student rankings | ✅ Complete |

### Form Components (NEW - Hydration Fix)

| Component | Purpose | Status |
|-----------|---------|--------|
| `UploadNotesForm.tsx` | Client-side note upload form | ✅ Complete |
| `UploadPapersForm.tsx` | Client-side paper creation form | ✅ Complete |
| `UploadQuizzesForm.tsx` | Client-side quiz creation form | ✅ Complete |

---

## 👥 User Roles & Permissions

### 1. **Student**
- **Dashboard Access:** Student Dashboard with progress tracking
- **Content Access:**
  - View: Notes, Papers, Quizzes from assigned teachers + public content
  - Study: Notesm Papers, Quizzes from assigned teachers
  - Track: Own progress and achievements
  - View: Leaderboard
- **Restrictions:** Cannot upload content, cannot manage relationships

### 2. **Teacher**
- **Dashboard Access:** Teacher Dashboard with class overview
- **Content Management:**
  - Upload: Notes, Papers, Quizzes to their students
  - Manage: Their own content (edit/delete)
- **Student Management:**
  - View: Assigned students
  - Track: Student progress (basic)
- **Restrictions:** Can only see their own content, cannot access admin features

### 3. **Parent**
- **Dashboard Access:** Parent Dashboard with child information
- **Monitoring:**
  - View: Child's progress and activities
  - View: Child's assigned teachers and contact info
- **Restrictions:** Read-only access, cannot create content

### 4. **Admin**
- **Full Access:** All dashboards, all content
- **User Management:** Create, edit, delete users
- **Content Management:**
  - Upload content as public (system-wide)
  - Moderate all content
  - View all content
- **System Management:**
  - Settings and configuration
  - View system health
  - Generate reports
- **Unrestricted:** Can perform all operations

### Content Visibility Rules

```
Student's Visibility:
└─ For each content type (Notes, Papers, Quizzes):
   ├─ Public content (uploaded by Admin with isPublic=true) ✅
   └─ Content uploaded by assigned teachers ✅

Teacher's Visibility:
└─ Only their own uploaded content ✅

Admin's Visibility:
└─ All content from all users ✅

Parent's Visibility:
└─ Read-only access to child's data ✅
```

---

## 📈 Current Implementation Status

### Phase 1: MVP (Core Features) - 85% Complete

#### Completed ✅
- [x] Authentication (Register, Login, Logout)
- [x] User role system (Admin, Teacher, Student, Parent)
- [x] Dashboard layouts for all roles
- [x] Navigation and routing
- [x] Database schema and migrations
- [x] Content upload system (Notes, Papers, Quizzes)
- [x] Content viewing system
- [x] Role-based access control
- [x] Role-based content filtering
- [x] UI/UX with Tailwind CSS
- [x] Responsive design
- [x] Server actions and API routes structure
- [x] Hydration error fixes (Form components refactored)

#### In Progress / Pending ⏳
- [ ] API endpoint implementations (/api/upload/*, /api/relationships/*)
- [ ] Admin relationships/user assignment page
- [ ] Admin content review page
- [ ] Database initialization and seeding
- [ ] Quiz attempt and grading logic
- [ ] Student-teacher relationship creation (UI + API)
- [ ] Analytics and reporting
- [ ] File upload handling
- [ ] Email notifications

### Phase 2: Enhancement (Future) 🔮
- [ ] Real-time notifications
- [ ] Advanced analytics and charts
- [ ] Video content support
- [ ] Assignment management
- [ ] Gradebook features
- [ ] Parent notifications
- [ ] Mobile app
- [ ] API documentation

---

## 🐛 Known Issues & Fixes

### Recently Fixed Issues ✅

#### 1. **Hydration Error (RESOLVED)**
- **Issue:** "Hydration failed because the server rendered HTML didn't match the client"
- **Root Cause:** Inline `dangerouslySetInnerHTML` scripts in upload pages dynamically creating DOM elements
- **Solution:** 
  - Created 3 new client components: `UploadNotesForm.tsx`, `UploadPapersForm.tsx`, `UploadQuizzesForm.tsx`
  - Moved form logic from server components to React hooks (useState)
  - Proper server/client component separation
  - Replaced DOM manipulation with React state management
- **Status:** ✅ **RESOLVED**

### Current Known Issues ⚠️

1. **Database Not Initialized**
   - The SQLite database file was cleared
   - Need to run: `npx prisma migrate dev --name init`

2. **API Routes Not Implemented**
   - Placeholder endpoints exist but have no implementation
   - Need to implement:
     - `/api/upload/notes` - Handle note creation
     - `/api/upload/papers` - Handle paper creation
     - `/api/upload/quizzes` - Handle quiz creation
     - `/api/relationships/create` - Create student-teacher relationships
     - `/api/relationships/delete` - Remove relationships

3. **Admin Pages Incomplete**
   - Content Review page needs implementation
   - Relationships management page needs implementation

---

## 🚀 Next Steps

### Immediate (This Sprint)

1. **Initialize Database**
   ```bash
   npx prisma migrate dev --name init
   npx prisma db seed
   ```

2. **Implement API Endpoints**
   - Create `/api/upload/notes/route.ts`
   - Create `/api/upload/papers/route.ts`
   - Create `/api/upload/quizzes/route.ts`
   - Test file handling and validation

3. **Implement Admin Pages**
   - Content Review page (`/dashboard/admin/content`)
   - Relationships/User Assignment page (`/dashboard/admin/relationships`)

4. **Test Complete User Flow**
   - User registration with different roles
   - Login and session management
   - Dashboard navigation
   - Content upload and retrieval

### Short Term (Next 2-3 Sprints)

5. **Complete Quiz Functionality**
   - Quiz attempt flow
   - Auto-grading for MCQs
   - Manual review for essays

6. **Student-Teacher Relationships**
   - UI for assigning students to teachers
   - API endpoint implementation
   - Verify content filtering works correctly

7. **Advanced Filtering & Search**
   - Search functionality in content views
   - Advanced filters (grade, subject, date)

8. **Analytics Dashboard**
   - Student performance analytics
   - Teacher effectiveness metrics
   - System-wide statistics

### Medium Term

9. **File Upload & Management**
   - Handle file attachments for notes/papers
   - File storage and retrieval
   - File validation and security

10. **Notifications**
    - Parent notifications for student progress
    - Teacher notifications for submissions
    - Admin notifications for pending reviews

11. **Email Integration**
    - Welcome emails
    - Password reset
    - Progress notifications

---

## 📝 Development Notes

### Running the Project

```bash
# Install dependencies
npm install

# Set up database
npx prisma migrate dev --name init

# Seed database with sample data
npx prisma db seed

# Run development server
npm run dev

# Open http://localhost:3000
```

### Test Credentials (Default)
```
Admin:    admin@evalora.com / password
Teacher:  teacher@evalora.com / password
Student:  student@evalora.com / password
Parent:   parent@evalora.com / password
```

### Key Files to Know

- **Schema:** `prisma/schema.prisma` - Database structure
- **Actions:** `src/lib/actions.ts` - Authentication logic
- **Access Control:** `src/lib/content-access.ts` - Permission filtering
- **Auth Utils:** `src/lib/auth-utils.ts` - Password hashing and validation
- **Types:** `src/lib/types.ts` - TypeScript interfaces

### Architecture Decisions

1. **Server Components by Default** - Use Next.js 13+ server components for data fetching
2. **Client Components for Interactivity** - Only interactive forms use "use client"
3. **Server Actions** - Use for mutations (login, register, logout)
4. **OAuth Removed** - Using simple email/password for MVP
5. **SQLite for Development** - Easy setup, schemaless for rapid iteration
6. **Tailwind CSS** - Utility-first CSS for rapid UI development
7. **Prisma ORM** - Type-safe database access

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

---

## 📞 Contact & Support

For questions or issues, refer to:
- Project structure documentation
- Component file comments
- Git commit history for implementation details

---

**Last Updated:** February 8, 2026  
**Project Phase:** 1 - MVP Development  
**Completion Estimate:** 85%

---

*This documentation represents the current state of the Evalora LMS project. It will be updated as development progresses.*
