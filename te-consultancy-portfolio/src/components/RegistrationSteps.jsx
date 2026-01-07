// components/RegistrationSteps.jsx
import React from "react";
import {
  CreditCard,
  MapPin,
  Lock,
  CheckCircle,
  User,
  TrendingUp,
} from "lucide-react";
import styles from "./RegistrationSteps.module.css";

const RegistrationSteps = () => {
  const steps = [
    {
      icon: <User />,
      title: "Sign in with ID Card",
      description: "Secure verification process using official identification",
    },
    {
      icon: <MapPin />,
      title: "Select Country Location",
      description: "Choose your operating jurisdiction for compliance",
    },
    {
      icon: <CreditCard />,
      title: "User Configuration",
      description: "Set up your account preferences and access levels",
    },
    {
      icon: <TrendingUp />,
      title: "Enter Business Details",
      description: "Provide company information and requirements",
    },
    {
      icon: <CheckCircle />,
      title: "Document Verification",
      description: "Upload and verify required documentation",
    },
    {
      icon: <Lock />,
      title: "Enjoy Full Access",
      description: "Complete access to our consultancy portal and services",
    },
  ];

  return (
    <section className={styles.registrationSection} id="registration">
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Registration Process</h2>
        <p className={styles.sectionSubtitle}>
          Our easy registration steps are designed with your convenience in
          mind. With clear instructions and minimal requirements, you'll be able
          to complete the process smoothly and securely.
        </p>

        <div className={styles.stepsContainer}>
          <div className={styles.stepsGrid}>
            {steps.map((step, index) => (
              <div className={styles.stepCard} key={index}>
                <div className={styles.stepNumber}>{index + 1}</div>
                <div className={styles.stepIcon}>{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>

          <div className={styles.registrationCta}>
            <h3>Ready to Get Started?</h3>
            <p>
              Begin your registration process and access our premium consultancy
              services
            </p>
            <a
              href="https://docs.google.com/forms/d/12GQHzC70Rczg-GefxOVhV1WHMpHcztb71LMZSkETZ2I/edit"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryButton}
            >
              Start Registration
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationSteps;
