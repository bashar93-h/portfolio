import styles from './Hero.module.css';

function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <h1 className={styles.name}>Bashar Abdulaziz</h1>
        <h2 className={styles.role}>Software Engineer | Frontend Developer</h2>
        <p className={styles.tagline}>
          Crafting innovative software solutions with passion and precision
        </p>
        <div className={styles.cta}>
          <a href="#projects" className={styles.primaryBtn}>View My Work</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={styles.secondaryBtn}>Download Resume</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
