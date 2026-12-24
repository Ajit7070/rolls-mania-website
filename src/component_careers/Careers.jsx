"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { FiArrowRight, FiChevronRight, FiUpload } from "react-icons/fi";

import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import styles from "./Careers.module.css";

export default function Careers() {
  const pageRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    reason: "",
    verification: "",
  });

  const [resume, setResume] = useState(null);
  const [formStatus, setFormStatus] = useState("");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".careerHeroContent", {
          opacity: 0,
          x: -35,
          duration: 0.8,
          ease: "power3.out",
        });

        gsap.from(".careerFormCard", {
          scrollTrigger: {
            trigger: ".careerFormCard",
            start: "top 80%",
            once: true,
          },
          opacity: 0,
          y: 35,
          duration: 0.8,
          ease: "power3.out",
        });
      });

      return () => mm.revert();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormStatus("");
  };

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      setFormStatus("Please upload a PDF, DOC or DOCX file.");
      event.target.value = "";
      setResume(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFormStatus("Resume size should not exceed 5 MB.");
      event.target.value = "";
      setResume(null);
      return;
    }

    setResume(file);
    setFormStatus("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.phone.replace(/\D/g, "").length !== 10) {
      setFormStatus("Please enter a valid 10-digit contact number.");
      return;
    }

    if (!resume) {
      setFormStatus("Please upload your resume.");
      return;
    }

    if (formData.verification.trim() !== "2932") {
      setFormStatus("Please enter the correct verification code.");
      return;
    }

    setFormStatus(
      "Your details are validated. Connect the application API to submit your application.",
    );
  };

  return (
    <div ref={pageRef} className={styles.careersPage}>
      <Header />

      <main>
        <section className={styles.careersHero} aria-labelledby="careers-title">
          <div className={styles.heroVisual} aria-hidden="true">
            <img
              src="/assets/rolls-mania/careers/careerbgfood.webp"
              alt=""
              draggable="false"
            />
          </div>

          <div className={styles.heroInner}>
            <div className={`${styles.heroContent} careerHeroContent`}>
              <p className={styles.heroEyebrow}>CAREERS AT ROLLS MANIA</p>

              <h1 id="careers-title" className={styles.heroTitle}>
                BUILD YOUR FUTURE.
                <span>GROW WITH US.</span>
              </h1>

              <p className={styles.heroDescription}>
                Passionate about good food and great experiences? Take the next
                step in your career and become a part of the Rolls Mania family.
              </p>

              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <FiChevronRight aria-hidden="true" />
                <span aria-current="page">Careers</span>
                <FiArrowRight aria-hidden="true" />
              </nav>
            </div>
          </div>
        </section>

        <section
          className={styles.applicationSection}
          aria-labelledby="application-title"
        >
          <div className={styles.applicationContainer}>
            <div className={styles.applicationLayout}>
              {/* LEFT: CAREER APPLICATION FORM */}
              <div className={`${styles.formCard} careerFormCard`}>
                <p className={styles.sectionEyebrow}>
                  YOUR NEXT CHAPTER STARTS HERE.
                </p>

                <h2 id="application-title" className={styles.formTitle}>
                  APPLY NOW
                </h2>

                <p className={styles.formDescription}>
                  Tell us a little about yourself. Fill in the details below and
                  share your resume with us.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className={styles.formFields}>
                    <div className={styles.field}>
                      <label htmlFor="career-name">Full Name</label>
                      <input
                        id="career-name"
                        type="text"
                        name="name"
                        placeholder="Enter Your Full Name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="career-phone">Contact Number</label>
                      <input
                        id="career-phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter Contact Number"
                        autoComplete="tel"
                        inputMode="numeric"
                        maxLength={15}
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                      <small>Please enter a 10-digit number.</small>
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="career-email">Email Address</label>
                      <input
                        id="career-email"
                        type="email"
                        name="email"
                        placeholder="Enter Email Address"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="career-address">Address</label>
                      <textarea
                        id="career-address"
                        name="address"
                        placeholder="Enter Your Address"
                        rows={3}
                        value={formData.address}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="career-reason">
                        Why do you think you're suitable for this position?
                      </label>
                      <textarea
                        id="career-reason"
                        name="reason"
                        placeholder="Tell us about yourself and why you'd be a good fit..."
                        rows={4}
                        value={formData.reason}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="career-resume">Upload Your Resume</label>

                      <label
                        className={styles.uploadBox}
                        htmlFor="career-resume"
                      >
                        <FiUpload aria-hidden="true" />
                        <span>
                          {resume ? resume.name : "Choose your resume"}
                        </span>
                        <small>PDF, DOC or DOCX · Max 5 MB</small>
                      </label>

                      <input
                        className={styles.fileInput}
                        id="career-resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleResumeChange}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.verificationRow}>
                    <div
                      className={styles.verificationCode}
                      aria-label="Demo verification code: 2932"
                    >
                      2932
                    </div>

                    <label
                      className={styles.srOnly}
                      htmlFor="career-verification"
                    >
                      Enter verification code
                    </label>

                    <input
                      id="career-verification"
                      type="text"
                      name="verification"
                      placeholder="Type the text in the image"
                      maxLength={4}
                      autoComplete="off"
                      value={formData.verification}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <p className={styles.verificationHelp}>
                    Demo code shown above. A production form should use
                    server-side validation or a proper CAPTCHA.
                  </p>

                  {formStatus && (
                    <p className={styles.formStatus} role="status">
                      {formStatus}
                    </p>
                  )}

                  <button type="submit" className={styles.submitButton}>
                    <span>SUBMIT APPLICATION</span>
                    <FiArrowRight aria-hidden="true" />
                  </button>
                </form>
              </div>

              {/* RIGHT: FOOD PROMO CARD + BOTTOM FOOD IMAGE */}
              <div className={styles.foodPromoColumn}>
                <aside
                  className={`${styles.foodPromoCard} careerFoodCard`}
                  aria-label="Good Food, Great Careers"
                >
                  <div className={styles.foodPromoText}>
                    <span>Good Food</span>
                    <span>Great Careers!</span>
                  </div>

                  <img
                    src="/assets/rolls-mania/careers/career-form-food.webp"
                    alt="Rolls Mania strawberry drink served with fresh strawberries"
                    className={`${styles.foodPromoImage} careerFoodImage`}
                    draggable="false"
                  />
                </aside>

                <img
                  src="/assets/rolls-mania/careers/career-bottom-food.webp"
                  alt="Rolls Mania delicious rolls"
                  className={styles.foodBottomImage}
                  draggable="false"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
