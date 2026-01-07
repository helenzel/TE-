// components/Testimonials.jsx
import React from "react";
import { Star } from "lucide-react";
import styles from "./Testimonials.module.css";

const Testimonials = () => {
  const testimonials = [
    {
      quote:
        "TE Consultancy transformed our financial operations. Their expertise in auditing and compliance helped us streamline processes and achieve 100% regulatory adherence. Highly professional team!",
      rating: 5,
      author: "Sarah Johnson",
      role: "CFO, TechCorp Industries",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    },
    {
      quote:
        "Outstanding consultancy services! They provided strategic insights that significantly improved our business performance. The team is knowledgeable, responsive, and truly committed to our success.",
      rating: 5,
      author: "Michael Chen",
      role: "CEO, Global Solutions Ltd",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    {
      quote:
        "Working with TE Consultancy has been a game-changer. Their risk management strategies and business consulting helped us navigate complex challenges and achieve sustainable growth.",
      rating: 5,
      author: "Emily Rodriguez",
      role: "Director, Finance & Operations",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
  ];

  return (
    <section className={styles.testimonialsSection} id="testimonials">
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>What Our Clients Say</h2>
        <p className={styles.sectionSubtitle}>
          Don't just take our word for it. Here's what our satisfied clients
          have to say about working with us.
        </p>
        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial, index) => (
            <div className={styles.testimonialCard} key={index}>
              <div className={styles.rating}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className={styles.star}
                    size={20}
                    fill="currentColor"
                  />
                ))}
              </div>
              <p className={styles.quote}>{testimonial.quote}</p>
              <div className={styles.author}>
                <img
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  className={styles.avatar}
                />
                <div className={styles.authorInfo}>
                  <h4>{testimonial.author}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
