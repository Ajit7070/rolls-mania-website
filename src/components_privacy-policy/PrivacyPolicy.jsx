"use client";

import { useState } from "react";
import { FiShield, FiArrowRight, FiArrowDown, FiInfo } from "react-icons/fi";
import Image from "next/image";
import styles from "./PrivacyPolicy.module.css";

const policySections = [
  {
    id: "welcome",
    title: "Welcome to Rolls Mania",
    eyebrow: "01 — INTRODUCTION",
    paragraphs: [
      "This site is owned by GOLDENOAK FOOD AND BEVERAGES PVT. LTD. hereinafter accredited by brand name ROLLS MANIA ®. This Privacy Policy is designed to tell you about our practices regarding collection, use, and disclosure of information that you may provide via this site. Please be sure to read this entire Privacy Policy before using or submitting information to this site.",
    ],
  },
  {
    id: "consent",
    title: "Consent",
    eyebrow: "02 — YOUR CONSENT",
    paragraphs: [
      "By using this site, you agree to the terms of this Privacy Policy. Whenever you submit information via this site, you consent to the collection, use and disclosure of the information in accordance with this Privacy Policy.",
    ],
  },
  {
    id: "information-collected",
    title: "Information Collected",
    eyebrow: "03 — INFORMATION",
    paragraphs: [
      "In general, you can visit this Web site without telling us who you are or revealing any information about yourself. Our web servers collect the domain names, not the e-mail addresses of visitors.",
      "ROLLS MANIA ® may collect personal information from you including your first and last name, address, telephone and mobile number(s), email address and any other information, when you knowingly provide us with this information. This will generally occur when you either:",
    ],
    list: [
      "Visit Online Ordering Site to Place Order",
      "Enter Into a Competition or Promotion",
      "Participate In a Survey",
      "Subscribe to Our Mailing List",
      "Apply For a Job",
      "Request Information Regarding Our Franchise System",
      "Submit Website Feedback",
    ],
  },
  {
    id: "use-disclosure",
    title: "Use and Disclosure",
    eyebrow: "04 — HOW WE USE YOUR INFORMATION",
    paragraphs: [
      "By using this site, you agree to the terms of this Privacy Policy. Whenever you submit information via this site, you consent to the collection, use and disclosure of the information in accordance with this Privacy Policy. Except as otherwise stated, we may use information collected via this site to improve the content of our site, to customize the site to your preferences, to communicate information to you (if you have requested it), and for any other purpose specified.",
      "ROLLS MANIA® may use the personal information that you submit to restaurant and process that information in order to provide goods and services. Generally, we may use your personal information in the ways in which you would expect, including but not limited to any of the following purposes:",
    ],
    list: [
      "To process any job application you may submit.",
      "To provide you with any franchise information you may request.",
      "To process any online ordering.",
      "To determine the number of visitors to our websites and conduct reviews of our sites.",
      "To respond to specific requests from visitors.",
      "To keep you informed about any changes to our websites.",
      "To conduct marketing research.",
    ],
    extraParagraphs: [
      "Further information on how we use your personal information when using our Internet ordering system. When using the ROLLS MANIA ®internet ordering system additional information is collected when you order online. The internet order system also stores information about your order to help you remember and re-order the same menu in future.",
    ],
  },
  {
    id: "third-party",
    title: "Third Party Disclosure",
    eyebrow: "05 — INFORMATION SHARING",
    paragraphs: [
      "ROLLS MANIA ® may share statistics and personal information between themselves and with companies that are related to ROLLS MANIA ® including our domestic and international branches. Personal information that you submit to ROLLS MANIA ® may be disclosed to a third party: Such as our suppliers, as mailing houses, who are employed to provide some of our services such to meet the purpose for which it was submitted.",
    ],
  },
  {
    id: "access-accuracy-security",
    title: "Access, Accuracy and Security",
    eyebrow: "06 — DATA SECURITY",
    paragraphs: [
      "ROLLS MANIA ® will take reasonable steps to ensure that the personal information collected is accurate, complete and up-to-date. You can access and request correction of any personal information concerning you at any time. You may also request that your personal information be deleted at any time. Any such requests should be made directly by contacting us. ROLLS MANIA ® will take reasonable steps to protect personal information from misuse, loss and unauthorized access, modification or disclosure.",
    ],
  },
  {
    id: "sensitive-information",
    title: "Sensitive Information",
    eyebrow: "07 — SENSITIVE DATA",
    paragraphs: [
      "ROLLS MANIA ® will not collect, use or disclose sensitive information except with your specific consent.",
    ],
  },
  {
    id: "click-stream-data",
    title: "Click Stream Data",
    eyebrow: "08 — WEBSITE DATA",
    paragraphs: [
      "Each time you visit the ROLLS MANIA ® site our server collects some anonymous information, known as click-stream data, including the type of browser and system you are using; the address of the site you have come from and move to after your visit; the date and time of your visit; and your server's IP address. ROLLS MANIA ® may collect this information for statistical purposes to find out how the websites is used and navigated, including the number of hits, the frequency and duration of visits, most popular session times. ROLLS MANIA® may use this information to evaluate and improve the ROLLS MANIA ® websites.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    eyebrow: "09 — COOKIES",
    paragraphs: [
      "A Cookie is a piece of information that our web server may send to your machine when you visit a ROLLS MANIA ® site. A Cookie helps us to recognize you when you re-visit our sites and to co-ordinate your access to different pages on the sites. For example, once you have placed a new order you may be offered the opportunity to personalize your order so that the system remembers it for future use. A cookie will be set on your machine that enables us to recognize your computer when you return to order your favorite pizza next time. With most Internet Browsers, you can erase Cookies from your computer hard drive, block all Cookies, or receive a warning before a Cookie is stored.",
      "If you want to do this, refer to your Browser instructions or help screen to learn more. If you disable all cookies, you may not be able to take advantage of all the features of our sites.",
    ],
  },
  {
    id: "changes",
    title: "Changes",
    eyebrow: "10 — POLICY UPDATES",
    paragraphs: [
      "If this Privacy Policy is changed, the revised policy will be posted on this site. Please check back periodically, and especially before you provide any personally identifiable information.",
    ],
  },
];

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("welcome");

  const handleNavigation = (id) => {
    setActiveSection(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className={styles.privacyPage}>
      {/* HERO */}
      <section className={styles.hero} aria-labelledby="privacy-hero-title">
        <div className={`rm-container ${styles.heroInner}`}>
          {/* LEFT CONTENT */}
          <div className={styles.heroContent}>
            <span className={styles.heroEyebrow}>SUPPORT & LEGAL.</span>

            <h1 id="privacy-hero-title" className={styles.heroTitle}>
              <span>YOUR PRIVACY.</span>
              <span className={styles.heroAccent}>OUR PRIORITY.</span>
            </h1>

            <p className={styles.heroDescription}>
              Your privacy matters to us. Learn how Rolls Mania collects, uses
              and protects your personal information.
            </p>

            <a href="#policy-content" className={styles.heroButton}>
              READ OUR POLICY
              <FiArrowDown aria-hidden="true" />
            </a>
          </div>

          {/* RIGHT FOOD IMAGE */}
          <div className={styles.heroVisual}>
            <div className={styles.heroFoodFrame}>
              <Image
                src="/assets/rolls-mania/privacypolicy/privacybgfood.webp"
                alt="Rolls Mania signature rolls, beverages and food packaging"
                width={1400}
                height={1100}
                priority
                unoptimized
                className={styles.heroFoodImage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* POLICY CONTENT */}

      <section id="policy-content" className={styles.policySection}>
        <div className="rm-container">
          <div className={styles.policyHeading}>
            <span className={styles.sectionLabel}>
              YOUR INFORMATION. YOUR TRUST.
            </span>

            <h2 className={styles.sectionTitle}>
              WELCOME AT ROLLS MANIA ®,
              <span>WE RECOGNIZE THAT PRIVACY IS IMPORTANT!</span>
            </h2>

            <p className={styles.sectionDescription}>
              Please read our Privacy Policy carefully to understand our
              practices regarding your personal information.
            </p>
          </div>

          <div className={styles.policyLayout}>
            {/* SIDEBAR */}

            <aside className={styles.sidebar}>
              <div className={styles.sidebarInner}>
                <span className={styles.sidebarHeading}>NAVIGATE TO</span>

                <nav
                  className={styles.sectionNavigation}
                  aria-label="Privacy policy sections"
                >
                  {policySections.map((section, index) => (
                    <button
                      key={section.id}
                      type="button"
                      className={`${styles.navItem} ${
                        activeSection === section.id ? styles.navItemActive : ""
                      }`}
                      onClick={() => handleNavigation(section.id)}
                    >
                      <span className={styles.navNumber}>
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className={styles.navText}>{section.title}</span>
                    </button>
                  ))}
                </nav>

                <div className={styles.sidebarNote}>
                  <FiInfo aria-hidden="true" />

                  <p>
                    Have questions about your privacy? Contact our team for
                    assistance.
                  </p>

                  <a href="/contact">
                    CONTACT US <FiArrowRight />
                  </a>
                </div>
              </div>
            </aside>

            {/* POLICY CARD */}

            <div className={styles.policyCard}>
              <div className={styles.cardHeader}>
                <div>
                  <span className={styles.cardEyebrow}>ROLLS MANIA</span>

                  <h2>Privacy Policy</h2>

                  <p>Please review the following information carefully.</p>
                </div>

                <div className={styles.cardIcon}>
                  <FiShield />
                </div>
              </div>

              <div className={styles.policyContent}>
                {policySections.map((section, index) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className={styles.policyBlock}
                  >
                    <div className={styles.blockNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className={styles.blockContent}>
                      <span className={styles.blockEyebrow}>
                        {section.eyebrow}
                      </span>

                      <h3>{section.title}</h3>

                      {section.paragraphs?.map((paragraph, i) => (
                        <p key={`paragraph-${i}`}>{paragraph}</p>
                      ))}

                      {section.list && (
                        <ul className={styles.policyList}>
                          {section.list.map((item, i) => (
                            <li key={`list-${i}`}>{item}</li>
                          ))}
                        </ul>
                      )}

                      {section.extraParagraphs?.map((paragraph, i) => (
                        <p key={`extra-${i}`}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div className={styles.policyFooter}>
                <FiShield aria-hidden="true" />

                <div>
                  <h3>Your Trust Matters.</h3>
                  <p>Thank you for being a part of the Rolls Mania family.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
