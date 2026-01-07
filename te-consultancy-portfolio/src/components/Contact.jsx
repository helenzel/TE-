// components/Contact.jsx
import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Calendar } from "lucide-react";
import * as emailjs from "@emailjs/browser";
import logo from "../assets/logo.jpeg";
import styles from "./Contact.module.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    // Map form field names to state keys
    const fieldMap = {
      from_name: "name",
      from_email: "email",
      subject: "subject",
      message: "message",
    };

    const stateKey = fieldMap[e.target.name] || e.target.name;
    setFormData({
      ...formData,
      [stateKey]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Use sendForm method which works better with form data
    // This method automatically extracts form values
    const form = e.target;

    // Also prepare template parameters manually as backup
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
      reply_to: formData.email,
    };

    console.log("=== EmailJS Configuration ===");
    console.log("Service ID: service_nti1ufv");
    console.log("Template ID: template_6exhb7l");
    console.log("Public Key: TPv-HDE-as5bGBR1W");
    console.log("Template Parameters:", templateParams);
    console.log("=============================");

    // Try using sendForm first (works with form element directly)
    emailjs
      .sendForm(
        "service_nti1ufv",
        "template_6exhb7l",
        form,
        "TPv-HDE-as5bGBR1W"
      )
      .then(
        (response) => {
          console.log("✅ SUCCESS!", response.status, response.text);
          alert("Message sent successfully! We'll get back to you soon.");
          setFormData({ name: "", email: "", subject: "", message: "" });
          setIsSubmitting(false);
        },
        (error) => {
          console.error("❌ sendForm failed, trying send method...", error);

          // Fallback: Try using send method with template parameters
          // Include all possible variable name variations
          const allParams = {
            // Standard EmailJS variables
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            reply_to: formData.email,
            // Common alternatives
            name: formData.name,
            email: formData.email,
            user_name: formData.name,
            user_email: formData.email,
            sender_name: formData.name,
            sender_email: formData.email,
            contact_name: formData.name,
            contact_email: formData.email,
            to_email: "tsigiee@gmail.com",
          };

          console.log(
            "Trying send method with all parameter variations:",
            allParams
          );

          return emailjs.send(
            "service_nti1ufv",
            "template_6exhb7l",
            allParams,
            "TPv-HDE-as5bGBR1W"
          );
        }
      )
      .then(
        (response) => {
          console.log("✅ SUCCESS!", response.status, response.text);
          alert("Message sent successfully! We'll get back to you soon.");
          setFormData({ name: "", email: "", subject: "", message: "" });
          setIsSubmitting(false);
        },
        (error) => {
          console.error("❌ EmailJS error details:", {
            status: error.status,
            text: error.text,
            statusText: error.statusText,
            error: error,
          });

          // More specific error messages
          let errorMessage = "Failed to send message.\n\n";
          if (error.status === 400) {
            errorMessage +=
              "❌ Error 400: Bad Request\n\n" +
              "This usually means your EmailJS template variables don't match.\n\n" +
              "📋 TO FIX THIS:\n" +
              "1. Go to https://dashboard.emailjs.com/\n" +
              "2. Navigate to: Email Templates → template_6exhb7l\n" +
              "3. Check what variable names your template uses\n" +
              "4. Your template should use ONE of these patterns:\n\n" +
              "   Pattern 1 (Standard):\n" +
              "   {{from_name}}, {{from_email}}, {{subject}}, {{message}}\n\n" +
              "   Pattern 2 (Simple):\n" +
              "   {{name}}, {{email}}, {{subject}}, {{message}}\n\n" +
              "   Pattern 3 (User prefix):\n" +
              "   {{user_name}}, {{user_email}}, {{subject}}, {{message}}\n\n" +
              "5. Update your template to use one of these patterns\n" +
              "   OR tell me which variables your template uses and I'll update the code.\n\n" +
              "Error details: " +
              (error.text || error.statusText || "See console");

            console.error("========================================");
            console.error("❌ EMAILJS TEMPLATE VARIABLE MISMATCH");
            console.error("========================================");
            console.error("Template ID: template_6exhb7l");
            console.error("Service ID: service_nti1ufv");
            console.error("");
            console.error("We tried sending these variables:");
            console.error(
              "- from_name, from_email, subject, message, reply_to"
            );
            console.error("- name, email, subject, message");
            console.error("- user_name, user_email, subject, message");
            console.error("- sender_name, sender_email, subject, message");
            console.error("- contact_name, contact_email, subject, message");
            console.error("");
            console.error(
              "Your template must use one of these variable name patterns."
            );
            console.error(
              "Check your EmailJS dashboard to see what variables your template expects."
            );
            console.error("========================================");
          } else if (error.status === 401) {
            errorMessage +=
              "Authentication failed. Please check your Public Key: TPv-HDE-as5bGBR1W";
          } else if (error.status === 403) {
            errorMessage +=
              "Service access denied. Please check your Service ID: service_nti1ufv";
          } else if (error.status === 404) {
            errorMessage +=
              "Service or template not found. Please verify:\n- Service ID: service_nti1ufv\n- Template ID: template_6exhb7l";
          } else {
            errorMessage += `Error: ${
              error.text || error.statusText || "Please try again later."
            }`;
          }

          alert(errorMessage);
          setIsSubmitting(false);
        }
      );
  };

  return (
    <section className={styles.contactSection} id="contact">
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Get In Touch</h2>
        <p className={styles.sectionSubtitle}>
          Have questions? We'd love to hear from you. Send us a message and
          we'll respond as soon as possible.
        </p>
        <div className={styles.contactContent}>
          <div className={styles.contactInfo}>
            <div className={styles.companyInfo}>
              <img
                src={logo}
                alt="TE Consultancy Logo"
                className={styles.logo}
              />
              <h3 className={styles.companyName}>TE Consultancy & Auditing</h3>
              <p className={styles.slogan}>
                "Standardization is the factor in our daily life"
              </p>
              <p className={styles.founded}>Founded in 2019</p>
            </div>
            <div className={styles.infoCard}>
              <h3>
                <Phone size={24} /> Phone
              </h3>
              <p>Tel: +251-9-11354412</p>
              <p>Mon-Fri: 9:00 AM - 6:00 PM</p>
            </div>
            <div className={styles.infoCard}>
              <h3>
                <Mail size={24} /> Email
              </h3>
              <p>tsigiee@gmail.com</p>
              <p>We respond within 24 hours</p>
            </div>
            <div className={styles.infoCard}>
              <h3>
                <MapPin size={24} /> Location
              </h3>
              <p>CMC Area</p>
              <p>Addis Ababa, Ethiopia</p>
            </div>
            <div className={styles.infoCard}>
              <h3>
                <Clock size={24} /> Business Hours
              </h3>
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 10:00 AM - 4:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="from_name">Full Name</label>
              <input
                type="text"
                id="from_name"
                name="from_name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="from_email">Email Address</label>
              <input
                type="email"
                id="from_email"
                name="from_email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="How can we help?"
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your requirements..."
                required
              ></textarea>
            </div>
            {/* Hidden field for reply_to */}
            <input type="hidden" name="reply_to" value={formData.email} />
            <button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
        <div className={styles.mapContainer}>
          <h3 className={styles.mapTitle}>Find Us</h3>
          <div className={styles.mapWrapper}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d38.763!3d9.012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24d49!2sCMC%2C%20Addis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2set!4v1234567890123!5m2!1sen!2set"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: "12px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TE Consultancy Location - CMC Area, Addis Ababa"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
