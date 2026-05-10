import styles from './About.module.css';

function About() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <h2 className={styles.title}>About Me</h2>
        <div className={styles.content}>
          <p>
            I'm a software engineer with a focus on Android development using Kotlin and
            Jetpack Compose, as well as modern web development. I enjoy building clean,
            maintainable applications following Clean Architecture and MVVM principles.
          </p>
          <p>
            When I'm not coding, you can find me exploring new technologies, contributing
            to open source, or sharing knowledge with the developer community.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
