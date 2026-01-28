import styles from './Projects.module.css';

function ProjectCard({ title, description, technologies, link, demo, color }) {
  return (
    <div className={styles.card} style={{ '--project-color': color }}>
      <div className={styles.colorBar}></div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
      <div className={styles.technologies}>
        {technologies.map((tech, index) => (
          <span key={index} className={styles.tech}>
            {tech}
          </span>
        ))}
      </div>
      <div className={styles.links}>
        {demo && (
          <a 
            href={demo} 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.demoLink}
          >
            🚀 Live Demo
          </a>
        )}
        {link && (
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.githubLink}
          >
            💻 GitHub
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
