# Pokémon App - IT 110 Final Project

A comprehensive Laravel + Inertia + React web application for discovering, evolving, and managing Pokémon teams.

## Project Overview

This project is built with:
- **Backend**: Laravel (PHP) with Inertia.js
- **Frontend**: React with Tailwind CSS and Framer Motion
- **Database**: SQLite (development)
- **API**: PokéAPI (https://pokeapi.co/api/v2)

## Team Members & Responsibilities

### 1. Christopher Rey Sanico - HTML Structure Lead
**Tasks Completed:**
- ✅ Created HTML wireframes for all major sections (Hero, Discover, Evolution, Regions, My Team)
- ✅ Added semantic containers for cards, grids, and evolution layouts
- ✅ Implemented Inertia-compatible HTML wrappers
- ✅ Built responsive HTML containers
- ✅ Created CRUD form structures (Add/Edit/Delete)

**Key Files:**
- `resources/js/Pages/Welcome.jsx` - Hero section
- `resources/js/Pages/Discover/` - Discovery pages
- `resources/js/Pages/Team/` - Team CRUD pages
- `resources/js/Layouts/AppLayout.jsx` - Base layout

### 2. Vincent Owen Cedeño - CSS Layout & Theme Designer
**Tasks Assigned:**
- Configure Tailwind theme (colors, gradients, shadows, spacing)
- Build layout grids + responsive structure
- Style all major pages with Tailwind CSS
- Create reusable UI components (buttons, forms, cards)
- Apply mobile-first responsive design
- Perform final UI/visual QA

**Key Files:**
- `tailwind.config.js` - Theme configuration
- `resources/css/app.css` - Global styles and components
- `postcss.config.js` - PostCSS configuration

### 3. Kirby Legada - Animation + Backend Assistant
**Frontend Animations - Tasks Assigned:**
- Set up Framer Motion animation base ✅
- Animate Hero intro + floating sprites ✅
- Add card hover animations
- Animate evolution transitions
- Animate regions reveal interactions
- Animate CRUD modals + transitions

**Backend Support - Tasks Assigned:**
- Scaffold Laravel route placeholders ✅
- Assist with API response formatting
- Implement middleware for protected CRUD routes
- Add backend fallback/error handlers

**Key Files:**
- Framer Motion animations in all React components
- `routes/web.php` - Route scaffolding

### 4. Sacha Mae Jaban - API Integration + Backend Lead
**API Work - Status:**
- ✅ Initialize Laravel + Inertia + React project
- ✅ Build Laravel API Services using Http::get
- ✅ Implement caching system for API responses
- ✅ Validate and sanitize API responses
- ✅ Create global error-handling wrapper

**CRUD Backend (Half) - Status:**
- ✅ Create migration + model for UserTeam
- ✅ Implement Create and Delete endpoints
- ✅ Add authentication middleware for CRUD routes
- ⏳ Optimize caching invalidation

**Key Files:**
- `app/Services/PokemonService.php` - API service layer
- `app/Models/UserTeam.php` - Team model
- `database/migrations/2024_11_30_000001_create_user_teams_table.php` - Team table
- `app/Http/Controllers/DiscoverController.php` - API integration
- `app/Http/Controllers/TeamController.php` - CRUD endpoints

### 5. Icoreykjavik Sebog - UI Logic + CRUD - Frontend + Backend Partner
**React Components & UI - Status:**
- ✅ Build React components for cards, modals, evolution viewer
- ⏳ Add search, filters, pagination
- ⏳ Add loading skeletons and empty states

**CRUD (Frontend + Backend Half) - Status:**
- ⏳ Implement Update CRUD endpoint in backend
- ✅ Create all Inertia CRUD forms
- ✅ Add frontend validation + error displays
- ⏳ Add notifications (success/error/delete confirm)

**State Management + UX - Status:**
- ⏳ Manage UI state (modal, selection, region toggles)
- ⏳ Add transitions + smooth section navigation
- ⏳ Debug all frontend-backend interactions

**Key Files:**
- `resources/js/Pages/Team/` - Team CRUD components
- `resources/js/Pages/Discover/` - Discovery components
- `app/Http/Controllers/TeamController.php` - CRUD logic

## Project Structure

```
pokemon-app/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       ├── DashboardController.php
│   │       ├── DiscoverController.php
│   │       ├── EvolutionController.php
│   │       ├── RegionController.php
│   │       └── TeamController.php
│   ├── Models/
│   │   ├── User.php
│   │   └── UserTeam.php
│   └── Services/
│       └── PokemonService.php
├── database/
│   └── migrations/
│       └── 2024_11_30_000001_create_user_teams_table.php
├── resources/
│   ├── css/
│   │   └── app.css
│   └── js/
│       ├── app.jsx
│       ├── bootstrap.js
│       ├── Components/
│       ├── Layouts/
│       │   └── AppLayout.jsx
│       └── Pages/
│           ├── Welcome.jsx
│           ├── Dashboard.jsx
│           ├── Discover/
│           │   ├── Index.jsx
│           │   └── Show.jsx
│           ├── Evolution/
│           │   ├── Index.jsx
│           │   └── Show.jsx
│           ├── Regions/
│           │   ├── Index.jsx
│           │   └── Show.jsx
│           └── Team/
│               ├── Index.jsx
│               └── Edit.jsx
├── routes/
│   └── web.php
├── .env
├── package.json
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

## Major Features

### 1. **Authentication**
- Breeze authentication integration ready
- Login/Register pages (placeholders for auth)
- Protected routes requiring authentication

### 2. **Discover**
- Browse all Pokémon from PokéAPI
- Search functionality
- Pagination support
- View detailed stats, abilities, types
- Add Pokémon to team from detail view

### 3. **Evolution**
- Track evolution chains
- View complete family trees
- Detailed stats comparison
- Visual evolution progression

### 4. **Regions**
- Explore Pokémon by region/generation
- Region information display
- Expandable for region-specific Pokémon

### 5. **Team Management (CRUD)**
- Create: Add Pokémon to personal team (max 6)
- Read: View full team with details
- Update: Edit nicknames, notes, team positions
- Delete: Remove Pokémon from team
- Team statistics and tracking

## Key Technologies & Libraries

### Backend
- Laravel 10+ (or compatible version)
- Inertia.js for server-side rendering
- Laravel Sanctum for API authentication
- Guzzle HTTP for external API calls

### Frontend
- React 18+
- Tailwind CSS 3+ for styling
- Framer Motion for animations
- Axios for HTTP requests
- Inertia React adapter

### API
- PokéAPI v2 (free, no authentication required)
- Caching system for performance
- Error handling and fallbacks

## Setup Instructions

### Prerequisites
- PHP 8.3+
- Node.js 18+
- Composer
- npm or yarn

### Installation

1. **Install PHP dependencies:**
```bash
composer install
```

2. **Install JavaScript dependencies:**
```bash
npm install
```

3. **Set up environment file:**
```bash
cp .env.example .env
php artisan key:generate
```

4. **Create database:**
```bash
php artisan migrate
```

5. **Build assets:**
```bash
npm run build
```

6. **Start development servers:**
```bash
# Terminal 1: Laravel server
php artisan serve

# Terminal 2: Vite dev server
npm run dev
```

## API Integration Details

### PokéAPI Endpoints Used
- `GET /pokemon` - List of Pokémon
- `GET /pokemon/{id}` - Pokémon details
- `GET /pokemon-species/{id}` - Species info for evolution
- `GET /evolution-chain/{id}` - Evolution chain data
- `GET /region/{id}` - Region information

### Caching Strategy
- 1 hour TTL for most endpoints
- Cache invalidation on team updates
- Fallback error handling for failed requests

## Next Steps / TODO

### Immediate
- [ ] Set up Breeze authentication pages
- [ ] Implement pagination in Discover
- [ ] Add loading skeletons and empty states
- [ ] Add success/error notifications

### Medium Priority
- [ ] Implement search filters
- [ ] Add sorting options
- [ ] Complete animation polish
- [ ] Mobile responsiveness testing
- [ ] Performance optimization

### Final Polish
- [ ] Comprehensive UI/UX testing
- [ ] Error handling edge cases
- [ ] Documentation completion
- [ ] Demo presentation prep

## Code Standards

- **PHP**: PSR-12 coding standards
- **JavaScript/React**: ES6+, functional components with hooks
- **CSS**: Tailwind utility classes with custom components
- **Git**: Meaningful commit messages, feature branches

## Performance Considerations

1. **API Caching**: 1-hour cache for Pokémon data
2. **Image Optimization**: Using official-artwork images from PokéAPI
3. **Code Splitting**: Lazy loading pages with Vite
4. **Database**: Indexes on frequently queried columns
5. **Frontend**: Animation performance optimization with Framer Motion

## Troubleshooting

### Common Issues

**Composer errors with OpenSSL:**
- Enable PHP extensions: `extension=openssl` in php.ini

**Port conflicts:**
- Laravel default: 8000, Vite default: 5173
- Change with `--port` flag: `php artisan serve --port=8001`

**Database errors:**
- Run migrations: `php artisan migrate`
- Fresh migration: `php artisan migrate:fresh`

## Contributing

Each team member should:
1. Create feature branches from `main`
2. Make atomic commits with clear messages
3. Submit PRs with descriptions
4. Test locally before submitting

## Contact & Support

For questions about specific sections:
- **HTML/Structure**: Christopher Rey Sanico
- **CSS/Styling**: Vincent Owen Cedeño
- **Animations**: Kirby Legada
- **API/Backend**: Sacha Mae Jaban
- **Frontend Logic**: Icoreykjavik Sebog

---

**Project Status**: In Development ✅
**Last Updated**: November 30, 2024
