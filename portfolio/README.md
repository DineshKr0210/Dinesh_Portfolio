# Dinesh Kumar - Developer Portfolio

A production-ready, fully responsive developer portfolio application built with Angular and TypeScript. Features a modern dark theme, smooth animations, and complete navigation solution.

## Features

✅ **Fully Responsive Design** - Mobile-first approach with breakpoints for tablets and desktops  
✅ **Dark Modern Theme** - Professional dark UI with cyan and blue accents  
✅ **Smooth Animations** - Fade-in, slide-in, and float animations throughout  
✅ **Fixed Navigation** - Sticky navbar with smooth scroll navigation  
✅ **Component-Based Architecture** - Reusable, modular components  
✅ **TypeScript** - Full type safety with interfaces for projects and experience  
✅ **Responsive Layouts** - CSS Grid and Flexbox for responsive design  

## Components

- **NavbarComponent** - Fixed top navigation with smooth scrolling
- **HomeComponent** - Hero section with name, title, and tech stack
- **AboutComponent** - Professional background and statistics
- **ExperienceComponent** - Timeline UI showcasing work experience
- **ProjectsComponent** - Grid of featured projects with tech stacks
- **SkillsComponent** - Skills organized by category
- **ContactComponent** - Contact form and social links
- **FooterComponent** - Copyright information

## Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── components/          # UI Components
│   │   │   ├── navbar/
│   │   │   ├── home/
│   │   │   ├── about/
│   │   │   ├── experience/
│   │   │   ├── projects/
│   │   │   ├── skills/
│   │   │   ├── contact/
│   │   │   └── footer/
│   │   ├── models/              # TypeScript interfaces
│   │   │   ├── experience.model.ts
│   │   │   ├── project.model.ts
│   │   │   └── skill.model.ts
│   │   ├── app.component.*      # Root component
│   │   ├── app-routing.module.ts # Routing configuration
│   │   └── app.module.ts        # Main module
│   ├── styles.css               # Global styles
│   ├── index.html               # Main HTML file
│   └── main.ts                  # Entry point
├── angular.json                 # Angular CLI config
├── tsconfig.json                # TypeScript config
└── package.json                 # Dependencies
```

## Technologies Used

- **Angular** (Latest version with TypeScript)
- **TypeScript** - For type-safe code
- **CSS3** - Flexbox, Grid, and Animations
- **Angular Router** - For navigation
- **Angular Forms** - For contact form

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Angular CLI (`npm install -g @angular/cli`)

### Installation

1. **Navigate to the portfolio directory:**
   ```bash
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   ng serve --open
   ```

4. **Open your browser:**
   Navigate to `http://localhost:4200/`

## Development Commands

- **Start dev server:** `ng serve`
- **Build for production:** `ng build --configuration production`
- **Generate component:** `ng generate component components/component-name`
- **Run tests:** `ng test`

## Features in Detail

### Responsive Design
- Mobile: 320px - 480px
- Tablet: 481px - 768px
- Desktop: 769px+

### Color Scheme
- Background: `#0f172a` (Dark Blue)
- Secondary Background: `#1e293b`
- Primary Accent: `#3b82f6` (Blue)
- Secondary Accent: `#06b6d4` (Cyan)
- Text: `#e2e8f0` (Light Gray)
- Muted Text: `#94a3b8` (Gray)

### Animations
- **Fade In**: Smooth opacity transitions
- **Slide In**: Directional movement animations
- **Float**: Continuous smooth vertical movement
- **Scale**: Growing and shrinking effects
- **Hover Effects**: Interactive element feedback

## Components Details

### Navbar
- Fixed positioning at top
- Smooth scroll navigation to sections
- Responsive mobile menu layout
- Gradient logo text

### Home Section
- Hero layout with introduction
- Tech stack display
- Animated decorative circles
- Call-to-action button

### About Section
- Professional background description
- Statistics cards (years, projects, technologies)
- Grid layout with hover effects

### Experience Section
- Timeline with vertical line
- Company details, roles, and dates
- Achievement list for each position
- Technology badges

### Projects Section
- Responsive grid layout
- Project cards with descriptions
- Technology tags for each project
- GitHub links

### Skills Section
- Skills grouped by category
- Category icons/indicators
- Interactive hover effects
- Flexible grid display

### Contact Section
- Contact information cards
- Contact form with validation
- Email and social links
- Responsive two-column layout

## Data Models

### Experience Interface
```typescript
interface Experience {
  id: number;
  company: string;
  duration: string;
  role: string;
  description: string[];
  technologies: string[];
}
```

### Project Interface
```typescript
interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubLink?: string;
  imageUrl?: string;
}
```

### SkillCategory Interface
```typescript
interface SkillCategory {
  category: string;
  skills: string[];
}
```

## Customization

### Change Personal Information
1. **Home Section** - Edit `home.component.html`
2. **About Section** - Edit `about.component.html`
3. **Experience** - Modify `experiences` array in `experience.component.ts`
4. **Projects** - Modify `projects` array in `projects.component.ts`
5. **Skills** - Modify `skillCategories` array in `skills.component.ts`
6. **Contact** - Edit `contact.component.html`

### Change Colors
Edit the color variables in the component CSS files or update `styles.css` for global colors.

## Performance

- Optimized bundle size
- Lazy loading ready
- Responsive images support
- Smooth 60fps animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Production Build

```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## Deployment

Ready to deploy on:
- Vercel
- Netlify
- Firebase Hosting
- GitHub Pages
- AWS S3

## Future Enhancements

- Add blog section
- Implement dark/light mode toggle
- Add testimonials section
- Implement contact form backend
- Add animation on scroll
- Add search functionality

## License

This project is open source and available under the MIT License.

## Author

**Dinesh Kumar** - Full Stack Developer

- Email: dineshkumar981215@gmail.com
- LinkedIn: [Connect on LinkedIn]
- GitHub: [View on GitHub]

---

Built with ❤️ using Angular
