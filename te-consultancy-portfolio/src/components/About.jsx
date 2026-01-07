// components/About.jsx
import React from "react";
import styles from "./About.module.css";

const About = () => {
  return (
    <section className={styles.aboutSection} id="about">
      <div className={styles.container}>
        <div className={styles.aboutContent}>
          <div className={styles.aboutText}>
            <h2 className={styles.sectionTitle}>
              About TE Consultancy & Auditing
            </h2>
            <h3>Excellence in Quality Control & Professional Standards</h3>
            <p>
              As a premier consultancy and auditing firm specializing in quality
              control, we provide comprehensive solutions that ensure the
              highest standards of quality, compliance, and operational
              excellence. Our team of certified professionals combines deep
              industry knowledge with practical expertise in quality management
              systems, process auditing, and continuous improvement to deliver
              exceptional results.
            </p>
            <div className={styles.aboutHighlights}>
              <div className={styles.highlightItem}>
                <h4>Quality Control & Assurance</h4>
                <p>
                  We implement robust quality control systems and conduct
                  thorough quality audits to ensure your products and services
                  meet the highest standards and regulatory requirements.
                </p>
              </div>
              <div className={styles.highlightItem}>
                <h4>Process Optimization & Standardization</h4>
                <p>
                  Drive operational excellence with our quality-focused
                  consultancy services — from process documentation to quality
                  management systems — designed to enhance efficiency and ensure
                  consistent quality delivery.
                </p>
              </div>
            </div>
          </div>
          <div className={styles.aboutImage}>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
              alt="Consultancy Team"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
