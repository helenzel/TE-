// components/Skills.jsx
import React, { useEffect, useRef } from "react";
import { BarChart, Shield, TrendingUp, FileText } from "lucide-react";
import styles from "./Skills.module.css";

const Skills = () => {
  const skillsRef = useRef(null);

  const skillCategories = [
    {
      icon: <BarChart />,
      title: "Quality Control Analysis",
      skills: [
        { name: "Quality Auditing", percentage: 95 },
        { name: "Quality Planning", percentage: 90 },
        { name: "Quality Reporting", percentage: 92 },
        { name: "Quality Metrics Analysis", percentage: 88 },
      ],
    },
    {
      icon: <Shield />,
      title: "Compliance & Risk",
      skills: [
        { name: "Regulatory Compliance", percentage: 98 },
        { name: "Quality Risk Assessment", percentage: 93 },
        { name: "Quality Controls", percentage: 90 },
        { name: "Quality Audit Management", percentage: 95 },
      ],
    },
    {
      icon: <TrendingUp />,
      title: "Business Strategy",
      skills: [
        { name: "Strategic Planning", percentage: 92 },
        { name: "Performance Optimization", percentage: 88 },
        { name: "Market Analysis", percentage: 85 },
        { name: "Growth Strategy", percentage: 90 },
      ],
    },
    {
      icon: <FileText />,
      title: "Documentation & Training",
      skills: [
        { name: "Process Documentation", percentage: 90 },
        { name: "Quality Training", percentage: 87 },
        { name: "Quality Policy Development", percentage: 92 },
        { name: "Knowledge Transfer", percentage: 88 },
      ],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll(
              `.${styles.skillProgress}`
            );
            progressBars.forEach((bar) => {
              const percentage = bar.getAttribute("data-percentage");
              bar.style.width = `${percentage}%`;
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      if (skillsRef.current) {
        observer.unobserve(skillsRef.current);
      }
    };
  }, []);

  return (
    <section className={styles.skillsSection} id="skills" ref={skillsRef}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Our Expertise</h2>
        <p className={styles.sectionSubtitle}>
          We bring decades of combined experience across various domains of
          consultancy and auditing.
        </p>
        <div className={styles.skillsGrid}>
          {skillCategories.map((category, index) => (
            <div className={styles.skillCategory} key={index}>
              <div className={styles.categoryHeader}>
                <div className={styles.categoryIcon}>{category.icon}</div>
                <h3>{category.title}</h3>
              </div>
              <div className={styles.skillsList}>
                {category.skills.map((skill, i) => (
                  <div key={i} className={styles.skillItem}>
                    <div className={styles.skillItemHeader}>
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={styles.skillPercentage}>
                        {skill.percentage}%
                      </span>
                    </div>
                    <div className={styles.skillBar}>
                      <div
                        className={styles.skillProgress}
                        data-percentage={skill.percentage}
                        style={{ width: "0%" }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
