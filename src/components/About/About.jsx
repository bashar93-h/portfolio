import styles from './About.module.css';

function About() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <h2 className={styles.title}>About Me</h2>
        <div className={styles.content}>
          <p>
            I'm a passionate developer with a focus on creating clean, efficient, 
            and user-friendly applications. With experience in modern web technologies, 
            I enjoy solving complex problems and building products that make a difference.
          </p>
          <p>
            When I'm not coding, you can find me exploring new technologies, 
            contributing to open source, or sharing knowledge with the developer community.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
