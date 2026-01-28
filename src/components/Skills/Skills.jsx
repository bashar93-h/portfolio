import styles from './Skills.module.css';

function Skills() {
const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'Python',
  'PHP',

  'React',
  'Next.js',
  'Vue.js',

  'Tailwind CSS',
  'Bootstrap',
  'Material UI',

  'Git and GitHub',
  'REST APIs',
];


  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <h2 className={styles.title}>Skills & Technologies</h2>
        <p className={styles.subtitle}>
          Tools and technologies I use to bring ideas to life
        </p>
        <div className={styles.skillsGrid}>
          {skills.map((skill, index) => (
            <button 
              key={index} 
              className={styles.skillButton}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
