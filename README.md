# 🏞️ Park Tracker - Inventory & Visit Management System

A modern, responsive web application for tracking parks you want to visit and managing your outdoor adventures. Built with Next.js 15, TypeScript, and modern web technologies.

## ✨ Features

### 🏞️ Park Management
- **Create Parks**: Add new parks with name, description, and images
- **Image Support**: Upload images directly or provide image URLs
- **Edit/Delete**: Full CRUD operations for managing your park inventory
- **Unique Names**: Prevents duplicate park entries

### 📊 Visit Tracking
- **Visit Status**: Toggle between "visited" and "to visit" states
- **Visual Indicators**: Color-coded badges and icons for quick status recognition
- **Statistics Dashboard**: Real-time stats showing total, visited, and to-visit counts
- **Multiple Controls**: Switch, button, and icon-based status toggles

### 🎨 User Interface
- **Modern Design**: Clean, responsive layout using shadcn/ui components
- **Mobile-Friendly**: Fully responsive design that works on all devices
- **Image Display**: Park cards with images, fallback icons, and error handling
- **Loading States**: Proper loading indicators during operations
- **Toast Notifications**: User-friendly feedback for all actions

## 🛠️ Technology Stack

### Core Framework
- **⚡ Next.js 15** - React framework with App Router
- **📘 TypeScript 5** - Type-safe JavaScript
- **🎨 Tailwind CSS 4** - Utility-first CSS framework

### UI Components
- **🧩 shadcn/ui** - High-quality, accessible components
- **🎯 Lucide React** - Beautiful icon library
- **🌈 Framer Motion** - Smooth animations

### Database & Backend
- **🗄️ Prisma** - Next-generation ORM with SQLite
- **🔄 TanStack Query** - Powerful data synchronization
- **🌐 Axios** - HTTP client for API requests

### Forms & Validation
- **🎣 React Hook Form** - Performant forms
- **✅ Zod** - TypeScript-first schema validation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd park-tracker
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up the database**
```bash
# Push the Prisma schema to the database
npm run db:push

# Generate Prisma client
npm run db:generate
```

4. **Start the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── parks/         # Park-related endpoints
│   │   │   ├── route.ts   # GET/POST parks
│   │   │   └── [id]/      # Individual park operations
│   │   └── upload/        # Image upload endpoint
│   ├── page.tsx           # Main application page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   └── ui/               # shadcn/ui components
├── hooks/                # Custom React hooks
└── lib/                  # Utilities and configurations
    ├── db.ts             # Database client
    └── utils.ts          # Utility functions
```

## 🗄️ Database Schema

The application uses Prisma with SQLite and includes the following model:

```prisma
model Park {
  id          String   @id @default(cuid())
  name        String   @unique
  description String?
  imageUrl    String?
  visited     Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

## 📸 Image Upload

The application supports two ways to add images to parks:

1. **File Upload**: Direct image upload with validation
   - Supported formats: JPEG, PNG, GIF, WebP
   - Maximum file size: 5MB
   - Automatic filename generation
   - Stored in `public/uploads/` directory

2. **URL Input**: Provide image URLs from external sources

## 🎯 API Endpoints

### Parks
- `GET /api/parks` - Fetch all parks
- `POST /api/parks` - Create a new park
- `PATCH /api/parks/[id]` - Update park (including visit status)
- `DELETE /api/parks/[id]` - Delete a park

### Upload
- `POST /api/upload` - Upload park images

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Environment Variables
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./db/custom.db"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide React](https://lucide.dev/)
- Database powered by [Prisma](https://prisma.io/)

---

Built with ❤️ for outdoor enthusiasts and park lovers! 🏞️
