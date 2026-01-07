// components/Hero.jsx
import React from "react";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero} id="home">
      {/* Floating particles */}
      <div className={styles.particles}>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={styles.particle}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Morphing shapes */}
      <div className={styles.morphingShapes}>
        <div className={styles.shape1}></div>
        <div className={styles.shape2}></div>
        <div className={styles.shape3}></div>
      </div>

      <div className={styles.container}>
        <div className={styles.heroContent}>
          <h2 className={styles.welcomeText}>
            <span className={styles.textReveal}>Welcome to</span>
          </h2>
          <h2 className={styles.companyName}>TE Consultancy & Auditing</h2>
          <h1 className={styles.mainHeading}>
            <span className={styles.wordReveal}>Enabling</span>{" "}
            <span className={styles.wordReveal}>Your</span>{" "}
            <span className={styles.wordReveal}>Path</span>{" "}
            <span className={styles.wordReveal}>to</span>{" "}
            <span className={styles.wordReveal}>Professional</span>{" "}
            <span className={styles.wordReveal}>Growth</span>{" "}
            <span className={styles.wordReveal}>and</span>{" "}
            <span className={styles.wordReveal}>Success</span>
          </h1>
          <p className={styles.subtitle}>
            <span className={styles.descriptionText}>
              Empowering your business journey with expert consultancy, rigorous
              auditing, and strategic guidance — helping you grow, manage, and
              achieve lasting success.
            </span>
          </p>
          <div className={styles.heroButtons}>
            <a href="#contact" className={styles.primaryButton}>
              <span className={styles.buttonText}>Get Started</span>
              <span className={styles.buttonGlow}></span>
            </a>
            <a href="#services" className={styles.secondaryButton}>
              <span className={styles.buttonText}>Our Services</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
