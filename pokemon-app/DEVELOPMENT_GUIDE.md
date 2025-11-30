# Pokémon App - Development Guide

## Getting Started

### 1. Clone/Update Your Local Repository
```bash
# Navigate to project directory
cd "C:\Users\venja\Desktop\IT 110 FINAL PROJECT\pokemon-app"

# Install dependencies
npm install
composer install
```

### 2. Set Up Environment
```bash
# Copy environment template
cp .env.example .env  # (or configure manually)

# Generate app key
php artisan key:generate

# Create SQLite database if needed
touch database/database.sqlite

# Run migrations
php artisan migrate
```

### 3. Start Development Servers

Open two terminals in the project directory:

**Terminal 1 - Laravel Backend:**
```bash
php artisan serve
# Runs on http://localhost:8000
```

**Terminal 2 - Vite Frontend:**
```bash
npm run dev
# Runs on http://localhost:5173
```

Visit `http://localhost:5173` in your browser.

---

## Development Workflow

### Folder Structure Overview

```
pokemon-app/
├── app/
│   ├── Http/Controllers/        # Backend logic
│   ├── Models/                  # Database models
│   └── Services/                # Business logic (APIs, etc.)
├── database/
│   └── migrations/              # Database schema
├── resources/
│   ├── css/                     # Tailwind & global styles
│   ├── js/
│   │   ├── Pages/               # Page components
│   │   ├── Components/          # Reusable components
│   │   ├── Layouts/             # Layout wrappers
│   │   ├── app.jsx              # App entry point
│   │   └── bootstrap.js         # Initialize axios
│   └── views/                   # Blade templates (legacy)
├── routes/
│   └── web.php                  # All route definitions
├── .env                         # Environment variables
├── package.json                 # NPM dependencies
├── tailwind.config.js           # Tailwind theme
└── vite.config.js               # Vite bundler config
```

---

## Team Responsibilities & Files

### Christopher Rey Sanico (HTML Structure)
**Primary Files:**
- `resources/js/Pages/**/*.jsx` - All page components
- `resources/js/Layouts/AppLayout.jsx` - Main layout

**Checklist:**
- [ ] All HTML is semantic (proper tags, hierarchy)
- [ ] Forms have proper labels and error displays
- [ ] Mobile-friendly structure
- [ ] Accessibility standards (alt text, ARIA labels)

---

### Vincent Owen Cedeño (CSS & Styling)
**Primary Files:**
- `tailwind.config.js` - Theme configuration
- `resources/css/app.css` - Global styles
- `resources/js/Pages/**/*.jsx` - Class names in components

**Workflow:**
1. Edit `tailwind.config.js` for theme changes
2. Add global styles in `app.css`
3. Use Tailwind utilities in components
4. Test responsive behavior (mobile, tablet, desktop)

**Useful Commands:**
```bash
# Check for unused CSS
npm run build   # Tailwind will purge unused classes

# Test responsive design
# Use DevTools: F12 > Device emulation or responsive mode
```

---

### Kirby Legada (Animations & Backend Assist)
**Primary Files:**
- All Page components (Framer Motion imports)
- `app/Http/Controllers/*.php` (error handling)
- `routes/web.php` (middleware additions)

**Animation Imports:**
```jsx
import { motion } from 'framer-motion'
```

**Common Animation Patterns:**
```jsx
// Fade in
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>

// Slide up
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
>

// Scale on hover
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
```

---

### Sacha Mae Jaban (API Integration & Backend)
**Primary Files:**
- `app/Services/PokemonService.php` - API logic
- `app/Http/Controllers/*Controller.php` - All controllers
- `app/Models/*.php` - Data models
- `database/migrations/*.php` - Database schema
- `routes/web.php` - Route definitions

**Key Responsibilities:**
1. Verify API calls to PokéAPI work
2. Test caching system
3. Handle API errors gracefully
4. Implement authentication
5. Database operations

**Testing API:**
```bash
# Laravel tinker (interactive shell)
php artisan tinker

# Test PokemonService
$service = app('App\Services\PokemonService');
$service->getPokemonList(20, 0);
$service->getPokemonDetails(1);
```

---

### Icoreykjavik Sebog (Frontend Logic & CRUD)
**Primary Files:**
- `resources/js/Pages/**/*.jsx` - All React components
- `resources/js/Components/` - Reusable components (to create)
- Form submissions in components

**Key Responsibilities:**
1. Implement search and filters
2. Add pagination
3. Create loading states
4. Add notifications
5. Manage state with hooks
6. Test all interactions

**Common Hooks Used:**
```jsx
import { useState } from 'react'
import { useForm, usePage } from '@inertiajs/inertia-react'

// Form submission
const { data, setData, post, put, delete: destroy } = useForm({...})

// Page props
const { auth, errors, flash } = usePage().props
```

---

## Git Workflow

### Creating a Feature Branch
```bash
# Update main branch
git pull origin main

# Create feature branch
git checkout -b feature/your-feature-name

# Example branch names:
# feature/add-search-filters
# fix/pokemon-loading-error
# style/improve-button-design
```

### Making Commits
```bash
# Check what changed
git status

# Stage files
git add <file>          # Specific file
git add .               # All changes

# Commit with meaningful message
git commit -m "feat: add search filter to Discover page"
git commit -m "fix: handle missing Pokemon images"
git commit -m "style: improve card hover effects"
```

**Commit Message Format:**
- `feat:` - New feature
- `fix:` - Bug fix
- `style:` - CSS/styling changes
- `refactor:` - Code restructuring
- `docs:` - Documentation
- `test:` - Tests

### Creating Pull Request
```bash
# Push your branch
git push origin feature/your-feature-name

# Then create PR on GitHub/GitLab with description
```

---

## Common Issues & Solutions

### Issue: "npm run dev" won't start
```bash
# Clear node modules and reinstall
rm -r node_modules package-lock.json
npm install
npm run dev
```

### Issue: PHP errors about missing extensions
```bash
# Enable in php.ini:
# extension=openssl
# extension=curl
# extension=json
```

### Issue: Database connection error
```bash
# Create SQLite database
touch database/database.sqlite

# Run migrations
php artisan migrate

# Or reset everything
php artisan migrate:fresh
```

### Issue: Tailwind classes not showing
```bash
# Rebuild CSS
npm run build

# Or if in dev mode, restart Vite
# Press Ctrl+C and run: npm run dev
```

### Issue: API calls failing
```bash
# Check .env has correct API URL
# POKEMON_API_BASE_URL=https://pokeapi.co/api/v2

# Test with tinker
php artisan tinker
Http::get('https://pokeapi.co/api/v2/pokemon/1');
```

---

## Testing Checklist

### Before Committing
- [ ] Code compiles without errors
- [ ] Page loads without 404s
- [ ] Forms submit and work
- [ ] API calls return data
- [ ] No console errors in DevTools
- [ ] Responsive on mobile viewport
- [ ] Accessibility check (alt text, labels)

### Before Deployment
- [ ] All tests pass
- [ ] Database migrations work
- [ ] Environment variables set
- [ ] Performance acceptable
- [ ] Security checks done
- [ ] Error handling tested
- [ ] Load testing done

---

## Useful Commands Reference

```bash
# Laravel
php artisan serve                   # Start server
php artisan migrate                 # Run migrations
php artisan tinker                  # Interactive shell
php artisan cache:clear             # Clear cache
php artisan key:generate            # Generate app key

# npm/Node
npm install                         # Install dependencies
npm run dev                         # Start dev server
npm run build                       # Build for production
npm run watch                       # Watch for changes

# Composer
composer install                    # Install PHP packages
composer update                     # Update packages
composer dump-autoload              # Regenerate autoloader

# Git
git status                          # Check changes
git add .                           # Stage all
git commit -m "message"             # Commit
git push origin branch-name         # Push
git pull origin main                # Pull latest
```

---

## Additional Resources

### Useful Documentation
- [Laravel Docs](https://laravel.com/docs)
- [React Hooks](https://react.dev/reference/react)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Inertia.js](https://inertiajs.com/)

### IDE/Editor Setup
- VS Code recommended
- Extensions:
  - Laravel Blade Formatter
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - Prettier Code Formatter

### Browser DevTools
- React DevTools Chrome extension
- Laravel Debugbar (install: `composer require barryvdh/laravel-debugbar --dev`)

---

## Contact & Support

If you get stuck:
1. Check the error message carefully
2. Search documentation (Laravel, React, Tailwind)
3. Check project README
4. Ask team member responsible for that section
5. Use online resources (Stack Overflow, etc.)

---

**Happy Coding! 🚀**

Last Updated: November 30, 2024
