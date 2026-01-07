// components/Features.jsx
import React from "react";
import { CheckCircle, Users, Target, Clock } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import styles from "./Features.module.css";

const Features = () => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 });

  const features = [
    {
      icon: <Clock />,
      title: "Right Time. Every Time.",
      description:
        "Whether it's compliance deadlines or strategic planning, we ensure timely delivery with precision and reliability.",
    },
    {
      icon: <Users />,
      title: "Elite Talent, United Vision",
      description:
        "Our powerhouse team of certified professionals brings innovative solutions, creative energy, and shared commitment to your success.",
    },
    {
      icon: <Target />,
      title: "Strategic Insights",
      description:
        "Through comprehensive analysis and industry knowledge, we help you optimize operations, mitigate risks, and unlock your business's full potential.",
    },
    {
      icon: <CheckCircle />,
      title: "Quality Compliance Guaranteed",
      description:
        "Rigorous quality control auditing processes that ensure 100% regulatory compliance and quality standards adherence.",
    },
  ];

  return (
    <section className={styles.featuresSection} ref={ref}>
      <div className={styles.container}>
        <h2
          className={`${styles.sectionTitle} ${
            isVisible ? styles.visible : ""
          }`}
        >
          Why Choose TE Consultancy
        </h2>
        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div
              className={`${styles.featureCard} ${
                isVisible ? styles.visible : ""
              }`}
              key={index}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
