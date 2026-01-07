// components/Footer.jsx
import React from "react";
import { Phone, Mail, MapPin, Clock, Calendar } from "lucide-react";
import logo from "../assets/logo.jpeg";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <img
              src={logo}
              alt="TE Consultancy Logo"
              className={styles.footerLogo}
            />
            <h3>TE Consultancy & Auditing</h3>
            <p className={styles.slogan}>
              "Standardization is the factor in our daily life"
            </p>
            <p>Founded in 2019</p>
            <p>Professional Partners in Business Excellence</p>
          </div>

          <div className={styles.footerSection}>
            <h4>Contact Information</h4>
            <div className={styles.contactInfo}>
              <p>
                <Phone size={16} /> Tel: +251-9-11354412
              </p>
              <p>
                <Mail size={16} /> tsigiee@gmail.com
              </p>
              <p>
                <MapPin size={16} /> CMC Area, Addis Ababa, Ethiopia
              </p>
              <p>
                <Clock size={16} /> Mon-Fri: 9:00 AM - 6:00 PM
              </p>
            </div>
          </div>

          <div className={styles.footerSection}>
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#testimonials">Testimonials</a>
              </li>
              <li>
                <a href="#certificates">Certificates</a>
              </li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4>Free Consultation</h4>
            <p>Get expert advice on your business needs</p>
            <a href="#contact" className={styles.footerButton}>
              Book Consultation
            </a>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>
            &copy; {new Date().getFullYear()} TE Consultancy & Auditing Partner.
            All rights reserved.
          </p>
          <p>Compliance | Excellence | Integrity</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
