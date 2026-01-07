// components/Stats.jsx
import React from "react";
import styles from "./Stats.module.css";

const Stats = () => {
  const stats = [
    {
      value: "7+",
      label: "Years of Excellence",
      description: "Trusted experience in consultancy & auditing",
    },
    {
      value: "50+",
      label: "Clients Served",
      description: "Satisfied businesses across industries",
    },
    {
      value: "50+",
      label: "Expert Team",
      description: "Certified professionals and consultants",
    },
    {
      value: "100%",
      label: "Compliance Rate",
      description: "Regulatory adherence guaranteed",
    },
  ];

  return (
    <section className={styles.statsSection}>
      <div className={styles.container}>
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div className={styles.statCard} key={index}>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
              <p className={styles.statDescription}>{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
