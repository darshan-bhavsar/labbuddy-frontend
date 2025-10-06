# LabBuddy Frontend

A modern Next.js frontend application for the LabBuddy Pathology Lab Management System.

## Features

- **Modern UI**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Role-based Access**: Different interfaces for Lab Admin, Lab Staff, Hospital Users
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Live notifications and status updates
- **Secure Authentication**: JWT-based authentication with role management

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI primitives
- **Forms**: React Hook Form with Zod validation
- **HTTP Client**: Axios
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Running LabBuddy backend API

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd labbuddy-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.local.example .env.local
   ```
   
   Edit `.env.local` and set your API URL:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Dashboard pages
│   ├── login/            # Authentication pages
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/           # Reusable components
│   ├── ui/              # Base UI components
│   └── layout/          # Layout components
├── lib/                 # Utilities and configurations
│   ├── api.ts          # API client
│   ├── auth.ts         # Authentication utilities
│   └── utils.ts        # Helper functions
└── types/              # TypeScript type definitions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## User Roles & Permissions

### Lab Admin
- Full system access
- Manage labs, hospitals, and users
- View all reports and analytics
- Configure system settings

### Lab Staff
- Manage patients and reports
- Upload report files
- Update report status
- View lab-specific data

### Hospital User
- View hospital-specific reports
- Track report status
- Access patient data for their hospital

### Patient
- View personal reports
- Download report files
- Track report status

## Key Features

### Dashboard
- Overview of key metrics
- Recent activity feed
- Quick action buttons
- Role-specific widgets

### Report Management
- Create new report bookings
- Track report lifecycle
- Upload and download files
- Status updates and notifications

### Patient Management
- Add and edit patient information
- Medical claim tracking
- Patient history and reports

### Hospital Management
- Manage hospital partnerships
- Hospital-specific settings
- User management per hospital

## API Integration

The frontend communicates with the LabBuddy backend API through:

- **Authentication**: JWT token-based authentication
- **RESTful APIs**: Standard HTTP methods for CRUD operations
- **File Upload**: Multipart form data for report files
- **Real-time Updates**: Polling for status changes

## Styling & Theming

- **Tailwind CSS**: Utility-first CSS framework
- **Custom Components**: Reusable UI components
- **Responsive Design**: Mobile-first approach
- **Dark Mode**: Ready for future dark theme support

## State Management

- **React Hooks**: useState, useEffect for local state
- **Context API**: For global authentication state
- **Form State**: React Hook Form for form management
- **API State**: Axios interceptors for global API handling

## Security

- **JWT Tokens**: Secure authentication
- **Role-based Access**: Component-level permissions
- **Input Validation**: Zod schema validation
- **XSS Protection**: Built-in Next.js security features

## Performance

- **Code Splitting**: Automatic route-based splitting
- **Image Optimization**: Next.js Image component
- **Bundle Analysis**: Built-in bundle analyzer
- **Caching**: API response caching

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Docker
```bash
# Build Docker image
docker build -t labbuddy-frontend .

# Run container
docker run -p 3000:3000 labbuddy-frontend
```

### Manual Deployment
```bash
# Build for production
npm run build

# Start production server
npm run start
```

## Environment Variables

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1

# Optional: Analytics
NEXT_PUBLIC_GA_ID=your-google-analytics-id

# Optional: Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=true
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License.