import styles from './Skills.module.css';

const skillCategories = [
  {
    label: 'Mobile Development',
    skills: [
      'Kotlin',
      'Jetpack Compose',
      'Android Studio',
      'MVVM',
      'Clean Architecture',
      'Room Database',
      'Hilt',
      'Coroutines',
      'Flow',
      'Retrofit',
      'DataStore',
      'WorkManager',
    ],
  },
  {
    label: 'Web Development',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Vue.js',
      'Tailwind CSS',
      'Bootstrap',
      'Material UI',
    ],
  },
  {
    label: 'Backend & Tools',
    skills: ['PHP', 'Python', 'Supabase', 'MySQL', 'Git', 'GitHub', 'REST APIs'],
  },
];

function Skills() {
  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <h2 className={styles.title}>Skills & Technologies</h2>
        <p className={styles.subtitle}>
          Tools and technologies I use to bring ideas to life
        </p>
        <div className={styles.categories}>
          {skillCategories.map((category) => (
            <div key={category.label} className={styles.category}>
              <h3 className={styles.categoryLabel}>{category.label}</h3>
              <div className={styles.skillsGrid}>
                {category.skills.map((skill) => (
                  <button key={skill} type="button" className={styles.skillButton}>
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
