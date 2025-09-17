# DevForum Frontend

A React-based frontend application for the DevForum community platform.

## Features

- 🔐 **User Authentication** - Login, register, and secure session management
- 🏠 **Home Feed** - Browse and search posts with sorting and filtering
- 📝 **Post Management** - Create, view, and interact with posts
- 💬 **Comments System** - Nested comments with voting (coming soon)
- 👤 **User Profiles** - View and edit user information
- 🔍 **Search & Discovery** - Find posts by content, tags, and users
- 📱 **Responsive Design** - Optimized for mobile and desktop
- ⚡ **Real-time Updates** - Live updates for votes and interactions

## Technology Stack

- **React 18** - Modern React with hooks and functional components
- **React Router 6** - Client-side routing and navigation
- **Axios** - HTTP client for API communication
- **Context API** - State management for authentication
- **CSS3** - Custom styling with responsive design
- **JWT** - Token-based authentication

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.js        # Navigation header
│   ├── Footer.js        # Site footer
│   ├── PostCard.js      # Post display component
│   └── ProtectedRoute.js # Route protection wrapper
├── pages/               # Page components
│   ├── Home.js          # Posts feed
│   ├── Login.js         # User login
│   ├── Register.js      # User registration
│   ├── Profile.js       # User profile
│   ├── CreatePost.js    # Post creation
│   ├── PostDetail.js    # Individual post view
│   └── AdminPanel.js    # Admin interface
├── services/            # API service layer
│   ├── api.js           # Axios configuration
│   ├── authService.js   # Authentication API
│   ├── postService.js   # Posts API
│   └── commentService.js # Comments API
├── context/             # React Context providers
│   └── AuthContext.js   # Authentication state
├── utils/               # Utility functions
├── styles/              # CSS stylesheets
│   ├── index.css        # Global styles
│   └── App.css          # App component styles
└── App.js               # Main application component
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- DevForum Backend API running on http://localhost:8080

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```bash
   REACT_APP_API_URL=http://localhost:8080/api
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The app will open at http://localhost:3000

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `build` folder.

## API Integration

The frontend communicates with the DevForum backend API through:

- **Authentication endpoints** - `/auth/login`, `/auth/register`, `/auth/refresh`
- **User management** - `/users/profile`, `/users/{id}`
- **Posts** - `/posts`, `/posts/{id}`, `/posts/search`
- **Comments** - `/comments`, `/comments/post/{postId}`
- **Votes** - `/votes/post/{postId}`, `/votes/comment/{commentId}`

## Features in Detail

### Authentication Flow
- JWT-based authentication with automatic token refresh
- Protected routes that require authentication
- Role-based access control for admin features
- Persistent login state across browser sessions

### Post Management
- Rich text post creation with title, content, and tags
- Post voting (upvote/downvote) system
- Post search and filtering capabilities
- Pagination for large post collections

### User Experience
- Responsive design that works on all devices
- Real-time feedback for user actions
- Loading states and error handling
- Accessible UI components

## Development

### Available Scripts

- `npm start` - Run development server
- `npm test` - Run tests
- `npm run build` - Build for production
- `npm run eject` - Eject from Create React App (irreversible)

### Code Style

- Use functional components with hooks
- Implement proper error boundaries
- Follow React best practices for state management
- Use semantic HTML and accessible design patterns

## Contributing

1. Follow the existing code structure and naming conventions
2. Add proper error handling for all API calls
3. Include loading states for async operations
4. Test on both mobile and desktop viewports
5. Update documentation for new features

## Environment Configuration

The app supports the following environment variables:

- `REACT_APP_API_URL` - Backend API base URL (default: http://localhost:8080/api)

## Known Issues & Future Enhancements

- [ ] Complete comment system implementation
- [ ] Add real-time notifications
- [ ] Implement file upload for posts
- [ ] Add markdown support for post content
- [ ] Implement advanced search filters
- [ ] Add dark mode theme
- [ ] Optimize for better performance with large datasets

## License

This project is part of the DevForum application suite.