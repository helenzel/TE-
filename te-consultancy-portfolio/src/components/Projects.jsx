// components/Projects.jsx
import React from "react";
import { ExternalLink } from "lucide-react";
import styles from "./Projects.module.css";

const Projects = () => {
  const projects = [
    {
      title: "Quality Control System Implementation",
      description:
        "Comprehensive quality control system for enterprise clients, ensuring 100% quality compliance and streamlined quality assurance processes. We provide complete quality management system setup, quality control training, and ongoing quality monitoring.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      tags: ["Quality Control", "Training", "Enterprise"],
      link: "#",
    },
    {
      title: "Quality Standards & Compliance Platform",
      description:
        "Strategic quality standards implementation and compliance management system helping businesses achieve quality excellence while maintaining full regulatory compliance. Includes quality control training programs for staff.",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
      tags: ["Quality Standards", "Training", "Compliance"],
      link: "#",
    },
    {
      title: "Quality Risk Assessment & Training Framework",
      description:
        "Advanced quality risk assessment and mitigation framework designed to protect businesses from quality-related threats. Comprehensive quality control training programs ensure your team maintains the highest quality standards.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      tags: ["Quality Risk", "Training", "Quality Control"],
      link: "#",
    },
  ];

  return (
    <section className={styles.projectsSection} id="projects">
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Our Success Stories</h2>
        <p className={styles.sectionSubtitle}>
          Explore some of our recent projects and see how we've helped
          businesses achieve their goals.
        </p>
        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <div className={styles.projectCard} key={index}>
              <img
                src={project.image}
                alt={project.title}
                className={styles.projectImage}
              />
              <div className={styles.projectContent}>
                <div className={styles.projectTags}>
                  {project.tags.map((tag, i) => (
                    <span key={i} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href="#contact" className={styles.projectLink}>
                  Learn More <ExternalLink size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
