# Job Portal Application

A modern, full-featured web application built with React and Vite that enables users to browse job listings, apply for positions, and manage their applications seamlessly.

## Overview

Job Portal is a responsive single-page application (SPA) designed to streamline the job search and application process. Users can explore available positions, view detailed job information, submit applications, and track their application history—all within an intuitive and user-friendly interface.

## Key Features

- **Job Listings**: Browse a comprehensive catalogue of available job opportunities
- **Job Details**: View comprehensive information about each position including description, requirements, and salary
- **Application Management**: Submit applications directly through the platform
- **Application Tracking**: Monitor the status of all submitted applications
- **Application History**: Access a summary of past applications and decisions
- **User Profile**: Manage personal information and preferences
- **Responsive Design**: Fully optimized for desktop and mobile devices

## Technology Stack

### Frontend
- **React 19**: Modern JavaScript library for building user interfaces
- **Vite**: Next-generation frontend build tool for optimal development experience
- **React Router DOM**: Client-side routing for seamless navigation
- **Redux Toolkit**: State management for efficient data flow
- **React Redux**: Official React bindings for Redux

### Development Tools
- **ESLint**: Code quality and consistency checking
- **Node.js**: JavaScript runtime environment

## Project Structure

```
jobportal-application/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── CourseCard.jsx  # Job listing card component
│   │   └── Header.jsx      # Navigation header
│   ├── pages/              # Page components for routing
│   │   ├── Home.jsx        # Job listings page
│   │   ├── JobDetails.jsx  # Individual job details
│   │   ├── Apply.jsx       # Job application form
│   │   ├── ApplicationList.jsx    # All applications view
│   │   ├── ApplicationSummary.jsx # Application details
│   │   └── Profile.jsx     # User profile page
│   ├── context/            # React Context for state management
│   │   └── UserContext.jsx # User context provider
│   ├── redux/              # Redux store configuration
│   │   ├── applicationSlice.jsx  # Application state slice
│   │   └── store.jsx       # Redux store setup
│   ├── hooks/              # Custom React hooks
│   │   └── useForm.jsx     # Form handling hook
│   ├── data/               # Static data
│   │   └── jobs.js         # Job listings data
│   ├── assets/             # Static assets
│   ├── App.jsx             # Root application component
│   ├── main.jsx            # Application entry point
│   └── style.css           # Global styles
├── public/                 # Public static files
├── package.json            # Project dependencies
├── vite.config.js          # Vite configuration
├── eslint.config.js        # ESLint configuration
├── index.html              # HTML entry point
└── README.md              # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jobportal-application
```

2. Install dependencies:
```bash
npm install
```

### Development Server

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

Create an optimized production build:

```bash
npm run build
```

Output files will be generated in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Code Quality

Run ESLint to check code quality:

```bash
npm run lint
```

## Application Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with job listings |
| `/job/:id` | Job details page |
| `/apply/:id` | Job application form |
| `/applications` | List of all submitted applications |
| `/applications/:id` | Application summary and details |
| `/profile` | User profile management |

## State Management

The application uses a hybrid state management approach:

- **Redux Toolkit**: Manages global application state, particularly for applications and job data
- **React Context**: Handles user-specific context and authentication state
- **Local Component State**: Manages form inputs and UI state using custom hooks

## Custom Hooks

### useForm
Provides reusable form handling functionality including:
- Form state management
- Input binding
- Form validation
- Submission handling

## Core Components

### Header
Navigation component providing links to main application sections.

### CourseCard
Displays individual job listings with key information and action buttons.

## API Integration

Job data is sourced from `src/data/jobs.js`. For production integration with a backend API, update the data fetching logic in relevant page components.

## Contributing

Contributions are welcome! Please follow these guidelines:
1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## Best Practices

- Follow the ESLint configuration for code consistency
- Keep components modular and reusable
- Use Redux for global state and Context for user-specific data
- Implement error handling and validation for forms
- Test components thoroughly before deployment

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an issue in the repository or contact the development team.

---

**Version**: 0.0.0  
**Last Updated**: February 2026