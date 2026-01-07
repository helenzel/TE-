// components/Services.jsx
import React from "react";
import {
  FileText,
  PieChart,
  Shield,
  TrendingUp,
  BarChart,
  Users,
} from "lucide-react";
import styles from "./Services.module.css";

const Services = () => {
  const services = [
    {
      icon: <FileText />,
      title: "Quality Control Auditing",
      description:
        "Comprehensive quality control audits and quality assurance verification to ensure standards compliance",
    },
    {
      icon: <PieChart />,
      title: "Quality Management Systems",
      description:
        "Strategic quality management system implementation and compliance management",
    },
    {
      icon: <Shield />,
      title: "Quality Risk Assessment",
      description:
        "Identify, assess, and mitigate quality-related risks effectively",
    },
    {
      icon: <TrendingUp />,
      title: "Process Quality Consulting",
      description:
        "Quality-focused process optimization and operational excellence strategies",
    },
    {
      icon: <BarChart />,
      title: "Quality Performance Audit",
      description:
        "Evaluate quality metrics, efficiency, and effectiveness of quality systems",
    },
    {
      icon: <Users />,
      title: "Quality Training & Documentation",
      description:
        "Quality control training, process documentation, and quality standards development",
    },
  ];

  return (
    <section className={styles.servicesSection} id="services">
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Our Professional Services</h2>
        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div className={styles.serviceCard} key={index}>
              <div className={styles.serviceIcon}>{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
