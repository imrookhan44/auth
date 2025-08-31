# Isomorphic Dashboard - Next.js Implementation

A modern, full-stack dashboard application built with Next.js, Supabase, and JWT authentication. This implementation provides a complete business management solution with sites data visualization, executive analytics, and secure authentication.

## 🚀 Features

- **Modern Dashboard Interface**: Clean, responsive design with sidebar navigation
- **Sites Management**: Comprehensive table with filtering, search, and status management
- **Executive Overview**: Advanced analytics with interactive charts (Recharts)
- **JWT Authentication**: Custom JWT token generation and validation
- **Database Integration**: Supabase with Row Level Security (RLS)
- **Real-time Data**: Live database connections with proper error handling
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## 📋 Requirements Met

✅ **Isomorphic Theme Installation**: Complete Next.js dashboard theme with modern UI components  
✅ **Database Connection**: Supabase integration with Sites data from maham ai.sql structure  
✅ **Sites Dashboard**: Full CRUD interface with search, filtering, and status management  
✅ **Executive Overview Page**: `/executive/overview` with data table and interactive charts  
✅ **JWT Authentication**: Custom JWT implementation protecting the overview page  
✅ **Documentation**: Complete setup and implementation guide  

## 🛠 Technology Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth + Custom JWT
- **Charts**: Recharts
- **Icons**: Lucide React

## 📁 Project Structure

\`\`\`
├── app/
│   ├── api/auth/                 # JWT API endpoints
│   ├── auth/                     # Authentication pages
│   ├── dashboard/                # Main dashboard pages
│   ├── executive/                # Executive overview (JWT protected)
│   └── layout.tsx                # Root layout with AuthProvider
├── components/
│   ├── auth/                     # Authentication components
│   ├── charts/                   # Recharts components
│   ├── executive/                # Executive-specific components
│   ├── layout/                   # Layout components (sidebar, header)
│   ├── sites/                    # Sites management components
│   └── ui/                       # shadcn/ui components
├── lib/
│   ├── auth/                     # JWT utilities and context
│   ├── supabase/                 # Supabase client configurations
│   └── utils.ts                  # Utility functions
├── scripts/                      # Database migration scripts
└── middleware.ts                 # Authentication middleware
\`\`\`

## 🚀 Installation & Setup

### 1. Prerequisites

- Node.js 18+ installed
- Supabase account and project
- Git for version control

### 2. Environment Variables

Create a `.env.local` file with the following variables:

\`\`\`env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# JWT Secret (change in production)
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# Development redirect URL
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/dashboard
\`\`\`

### 3. Database Setup

#### Step 1: Run Database Migrations

Execute the following SQL scripts in your Supabase SQL editor or run them through the v0 interface:

**Create Sites Table** (`scripts/001_create_sites_table.sql`):
\`\`\`sql
-- Create Sites table for the dashboard
CREATE TABLE IF NOT EXISTS public.sites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  zone TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('active', 'inactive', 'maintenance')),
  revenue DECIMAL(10,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.sites ENABLE ROW LEVEL SECURITY;

-- Create policies for CRUD operations
CREATE POLICY "Allow authenticated users to view sites" ON public.sites FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to insert sites" ON public.sites FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to update sites" ON public.sites FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to delete sites" ON public.sites FOR DELETE USING (auth.role() = 'authenticated');
\`\`\`

**Seed Sample Data** (`scripts/002_seed_sites_data.sql`):
\`\`\`sql
-- Insert sample Sites data for the dashboard
INSERT INTO public.sites (zone, status, revenue) VALUES
  ('North Zone', 'active', 125000.50),
  ('South Zone', 'active', 98750.25),
  ('East Zone', 'maintenance', 87500.00),
  ('West Zone', 'active', 156200.75),
  ('Central Zone', 'inactive', 45000.00),
  ('Coastal Zone', 'active', 203400.80),
  ('Mountain Zone', 'active', 67800.30),
  ('Desert Zone', 'maintenance', 34500.15);
\`\`\`

### 4. Install Dependencies

\`\`\`bash
npm install
# or
yarn install
\`\`\`

### 5. Run the Development Server

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🔐 Authentication Flow

### JWT Implementation

The application implements a dual authentication system:

1. **Supabase Authentication**: Handles user registration, login, and session management
2. **Custom JWT Tokens**: Generated upon successful login for additional security

#### Authentication Process:

1. User logs in through `/auth/login`
2. Supabase validates credentials
3. Custom JWT token is generated via `/api/auth/generate-token`
4. Token is stored in HTTP-only cookies and localStorage
5. Protected routes verify JWT tokens before rendering content

#### Protected Routes:

- `/executive/overview` - Requires valid JWT token
- All dashboard routes - Protected by Supabase middleware

## 📊 Dashboard Features

### Sites Management (`/dashboard/sites`)

- **Data Table**: Sortable, filterable table with all sites data
- **Search Functionality**: Real-time search across site zones
- **Status Filtering**: Filter by active, inactive, or maintenance status
- **Statistics Cards**: Overview metrics (total sites, active sites, revenue)
- **Actions Menu**: Copy ID, view details, edit, and delete options

### Executive Overview (`/executive/overview`)

- **JWT Protection**: Requires valid authentication token
- **KPI Cards**: Total sites, active sites, total revenue, average revenue
- **Revenue Chart**: Bar chart showing revenue distribution by zone
- **Status Distribution**: Pie chart showing site status breakdown
- **Performance Table**: Sites ranked by revenue with performance indicators

## 🎨 UI/UX Design

### Design System

- **Color Palette**: Professional neutral tones with accent colors
- **Typography**: Geist Sans for headings, system fonts for body text
- **Layout**: Sidebar navigation with responsive header
- **Components**: shadcn/ui component library for consistency

### Responsive Design

- **Mobile-First**: Optimized for mobile devices
- **Breakpoints**: Responsive grid layouts for tablets and desktop
- **Navigation**: Collapsible sidebar on smaller screens

## 🔧 API Endpoints

### Authentication APIs

- `POST /api/auth/generate-token` - Generate JWT token
- `GET /api/auth/verify-token` - Verify JWT token validity
- `POST /api/auth/signout` - Clear JWT cookies

### Database Operations

All database operations are handled through Supabase client with RLS policies ensuring data security.

## 🛡️ Security Features

### Row Level Security (RLS)

- All database tables have RLS enabled
- Policies restrict access to authenticated users only
- Prevents unauthorized data access

### JWT Security

- HTTP-only cookies prevent XSS attacks
- Token expiration (24 hours)
- Secure token generation with HS256 algorithm

### Middleware Protection

- Route-level authentication checks
- Automatic redirects for unauthenticated users
- Session refresh handling

## 🚀 Deployment

### Vercel Deployment (Recommended)

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key
JWT_SECRET=your_strong_production_jwt_secret
\`\`\`

## 📈 Performance Optimizations

- **Server Components**: Reduced client-side JavaScript
- **Static Generation**: Pre-rendered pages where possible
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting

## 🧪 Testing

### Manual Testing Checklist

- [ ] User registration and login
- [ ] JWT token generation and validation
- [ ] Sites table loading and filtering
- [ ] Executive overview charts rendering
- [ ] Protected route access control
- [ ] Responsive design on mobile devices

## 🔍 Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Verify Supabase environment variables
   - Check RLS policies are correctly configured

2. **JWT Authentication Failures**
   - Ensure JWT_SECRET is set
   - Check token expiration times

3. **Chart Rendering Issues**
   - Verify data format matches chart expectations
   - Check for client-side rendering requirements

## 📝 Development Notes

### Key Implementation Decisions

1. **Dual Authentication**: Supabase for user management + JWT for additional security
2. **Server Components**: Maximized use of React Server Components for performance
3. **Type Safety**: Full TypeScript implementation with proper type definitions
4. **Component Architecture**: Modular, reusable components following React best practices

### Future Enhancements

- Real-time data updates with Supabase subscriptions
- Advanced filtering and sorting options
- Export functionality for reports
- User role management
- Audit logging

## 📄 License

This project is built for demonstration purposes. Modify and use as needed for your projects.

---

**Built with ❤️ using Next.js, Supabase, and modern web technologies.**
