// components/Certificates.jsx
import React, { useState } from "react";
import { Award, X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Certificates.module.css";
import cert1 from "../assets/WhatsApp Image 2026-01-02 at 6.53.36 PM.jpeg";
import cert2 from "../assets/WhatsApp Image 2026-01-02 at 6.53.36 PM (1).jpeg";
import cert3 from "../assets/WhatsApp Image 2026-01-02 at 6.53.36 PM (2).jpeg";

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const certificatesPerPage = 6;

  const certificateCategories = {
    all: {
      name: "All Certificates",
      certificates: [
        {
          image: cert1,
          title: "Quality Management Certification",
          category: "quality",
          year: "2024",
        },
        {
          image: cert2,
          title: "ISO Compliance Recognition",
          category: "compliance",
          year: "2024",
        },
        {
          image: cert3,
          title: "Professional Excellence Award",
          category: "awards",
          year: "2023",
        },
        {
          image: cert1,
          title: "Quality Control Standards",
          category: "quality",
          year: "2023",
        },
        {
          image: cert2,
          title: "Regulatory Compliance Certificate",
          category: "compliance",
          year: "2023",
        },
        {
          image: cert3,
          title: "Industry Leadership Award",
          category: "awards",
          year: "2022",
        },
        {
          image: cert1,
          title: "Advanced Quality Assurance",
          category: "quality",
          year: "2022",
        },
        {
          image: cert2,
          title: "Compliance Excellence Certificate",
          category: "compliance",
          year: "2022",
        },
        {
          image: cert3,
          title: "Outstanding Service Recognition",
          category: "awards",
          year: "2021",
        },
      ],
    },
    quality: {
      name: "Quality Management",
      certificates: [
        {
          image: cert1,
          title: "Quality Management Certification",
          category: "quality",
          year: "2024",
        },
        {
          image: cert1,
          title: "Quality Control Standards",
          category: "quality",
          year: "2023",
        },
        {
          image: cert1,
          title: "Advanced Quality Assurance",
          category: "quality",
          year: "2022",
        },
      ],
    },
    compliance: {
      name: "Compliance & Standards",
      certificates: [
        {
          image: cert2,
          title: "ISO Compliance Recognition",
          category: "compliance",
          year: "2024",
        },
        {
          image: cert2,
          title: "Regulatory Compliance Certificate",
          category: "compliance",
          year: "2023",
        },
        {
          image: cert2,
          title: "Compliance Excellence Certificate",
          category: "compliance",
          year: "2022",
        },
      ],
    },
    awards: {
      name: "Awards & Recognition",
      certificates: [
        {
          image: cert3,
          title: "Professional Excellence Award",
          category: "awards",
          year: "2023",
        },
        {
          image: cert3,
          title: "Industry Leadership Award",
          category: "awards",
          year: "2022",
        },
        {
          image: cert3,
          title: "Outstanding Service Recognition",
          category: "awards",
          year: "2021",
        },
      ],
    },
  };

  const currentCategory = certificateCategories[selectedCategory];
  const totalCertificates = currentCategory.certificates.length;
  const totalPages = Math.ceil(totalCertificates / certificatesPerPage);
  const startIndex = (currentPage - 1) * certificatesPerPage;
  const endIndex = startIndex + certificatesPerPage;
  const currentCertificates = currentCategory.certificates.slice(
    startIndex,
    endIndex
  );

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1); // Reset to first page when category changes
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className={styles.certificatesSection} id="certificates">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Award className={styles.awardIcon} size={40} />
          <h2 className={styles.sectionTitle}>Our Certifications</h2>
          <p className={styles.sectionSubtitle}>
            Recognized excellence and professional accreditation in quality
            control and compliance
          </p>
        </div>

        {/* Category Filter */}
        <div className={styles.categoryFilter}>
          {Object.keys(certificateCategories).map((categoryKey) => (
            <button
              key={categoryKey}
              className={`${styles.categoryButton} ${
                selectedCategory === categoryKey ? styles.active : ""
              }`}
              onClick={() => handleCategoryChange(categoryKey)}
            >
              {certificateCategories[categoryKey].name}
              <span className={styles.categoryCount}>
                ({certificateCategories[categoryKey].certificates.length})
              </span>
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div className={styles.certificatesGrid}>
          {currentCertificates.map((cert, index) => (
            <div
              className={styles.certificateCard}
              key={index}
              onClick={() => setSelectedCertificate(cert)}
            >
              <div className={styles.certificateImageWrapper}>
                <img
                  src={cert.image}
                  alt={cert.title}
                  className={styles.certificateImage}
                />
                <div className={styles.certificateOverlay}>
                  <ZoomIn className={styles.overlayIcon} size={50} />
                  <p className={styles.overlayText}>Click to view full size</p>
                </div>
                <div className={styles.certificateBadge}>{cert.year}</div>
              </div>
              <div className={styles.certificateInfo}>
                <h3 className={styles.certificateTitle}>{cert.title}</h3>
                <span className={styles.certificateCategory}>
                  {certificateCategories[cert.category].name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              className={styles.paginationButton}
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <ChevronLeft size={20} />
              Previous
            </button>
            <div className={styles.paginationNumbers}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    className={`${styles.pageNumber} ${
                      currentPage === page ? styles.active : ""
                    }`}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </button>
                )
              )}
            </div>
            <button
              className={styles.paginationButton}
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              Next
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {/* Certificate Modal */}
        {selectedCertificate && (
          <div
            className={styles.modal}
            onClick={() => setSelectedCertificate(null)}
          >
            <div
              className={styles.modalContent}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className={styles.modalClose}
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close modal"
              >
                <X size={28} />
              </button>
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                className={styles.modalImage}
              />
              <div className={styles.modalInfo}>
                <h3 className={styles.modalTitle}>
                  {selectedCertificate.title}
                </h3>
                <p className={styles.modalCategory}>
                  {certificateCategories[selectedCertificate.category].name} •{" "}
                  {selectedCertificate.year}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certificates;
