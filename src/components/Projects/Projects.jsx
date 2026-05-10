import styles from './Projects.module.css';
import ProjectCard from './ProjectCard';

function Projects() {
  const projects = [
    {
      title: 'Smart Task & Habit Tracker',
      description:
        'An Android productivity app for managing daily tasks and habits. Built with Clean Architecture and MVVM, featuring offline storage, scheduled reminders, dark mode, and Material 3 theming.',
      technologies: [
        'Kotlin',
        'Jetpack Compose',
        'Room',
        'Hilt',
        'Retrofit',
        'Coroutines',
        'Flow',
        'DataStore',
        'WorkManager',
      ],
      link: 'https://github.com/bashar93-h/smart-task-habit-tracker',
      color: '#3ddc84',
    },
    {
      title: 'The Wild Oasis',
      description:
        'Built full-stack hotel management dashboard with authentication, booking system, and real-time analytics Implemented role-based access control and interactive charts for occupancy rates and revenue tracking',
      technologies: ['React', 'Styled Components', 'Supabase', 'React Query'],
      link: 'https://github.com/bashar93-h/the-serene-wild-oasis',
      demo: 'https://the-serene-wild-oasis.vercel.app',
      color: '#61dafb',
    },
    {
      title: 'The Wild Oasis Website',
      description:
        'Developed customer-facing booking website with server-side rendering for optimal performance Integrated, real-time cabin availability and reservation system using Next.js App Router',
      technologies: ['Next.js', 'Tailwind CSS', 'Supabase'],
      link: 'https://github.com/bashar93-h/the-wild-oasis-website',
      demo: 'https://the-serene-wild-oasis-website.vercel.app',
      color: '#68a063',
    },
    {
      title: 'Movie Search App',
      description:
        'Developed movie search application with real-time API integration and type-safe components Built favorite list feature with rating system and optimized API requests using debouncing',
      technologies: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'OMDB API'],
      link: 'https://github.com/bashar93-h/movie-search-app',
      demo: 'https://movie-search-pro-gamma.vercel.app',
      color: '#f7df1e',
    },
    {
      title: 'Global News Hub',
      description:
        'Built a news aggregator web application that fetches and displays real-time global news across multiple categories. Implemented multilingual support, dynamic filtering by topic, and clickable article previews linking to original sources.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Python', 'News API'],
      link: 'https://github.com/bashar93-h/Global-News-Hub',
      demo: 'https://global-news-hub-mbv9.vercel.app',
      color: '#1da1f2',
    },
    {
      title: 'WorldWise — Travel Tracker',
      description:
        'Interactive travel tracking app with world map visualization and city logging. Integrated a RESTful API with JSON Server for managing travel data and geolocation.',
      technologies: ['React', 'CSS Modules', 'React Router', 'Leaflet', 'JSON Server'],
      link: 'https://github.com/bashar93-h/the-world-wise',
      color: '#2b8a3e',
    },
  ];

  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <h2 className={styles.title}>Projects</h2>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
