"use client";

import { useState } from "react";
import { FiShield, FiArrowRight, FiArrowDown, FiInfo } from "react-icons/fi";
import Image from "next/image";
import styles from "@/components_privacy-policy/PrivacyPolicy.module.css";

const termsSections = [
  {
    id: "acceptance",
    title: "Acceptance of Terms and Use",
    eyebrow: "01 — ACCEPTANCE OF TERMS",
    paragraphs: [
      "We operate and host the Website located at: www.rollsmania.com, on servers that are located in India on behalf of GOLDENOAK FOOD AND BEVERAGES PVT. LTD., also the owner and franchisor of the Rolls Mania ® Brand.",
      "BY ACCESSING, BROWSING, AND/OR USING THE PAGES OR SERVICES POSTED ON THE WEBSITE, YOU AGREE TO THESE TERMS. YOU CONSENT TO RECEIVE REQUIRED NOTICES (IF ANY). YOU REPRESENT THAT YOU ARE AT LEAST EIGHTEEN (18) YEARS OF AGE OR THE AGE OF MAJORITY IN YOUR COUNTRY. IF YOU DO NOT WISH TO BE BOUND BY THESE TERMS OF USE, PLEASE DO NOT ACCESS, BROWSE, OR USE THE WEBSITE.",
      'GOLDENOAK FOOD AND BEVERAGES PVT. LTD., hereinafter accredited by brand name ROLLS MANIA ®, makes no representations about the suitability, completeness, timelines, reliability, or accuracy of the information, products and services described or contained on this site for any purpose. All information, products and services are provided "as is" without warranty of any kind, including all implied warranties and conditions of merchantability, fitness for a particular purpose, title and non-infringement.',
      "The Website may include a ROLLS MANIA ® restaurant locator; menu and nutrition information; catering information; contact information; About Us information, including history, news, social responsibility and FAQs; career information; and ROLLS MANIA ® franchise information.",
      "If you have questions about the products, procedures, or ingredients at a particular restaurant, please contact the restaurant.",
      "While we operate the Website, we are not responsible for the operation of ROLLS MANIA ® Franchisees. The restaurants are owned and operated by independent franchisees. The Franchisee is solely and independently responsible for its legal and regulatory compliance, for any issues relating to the sale of menu items to you, and for any employment or service-related matters in the restaurant.",
      "Any information available on the Website is not intended as an offer to sell, or the solicitation of an offer to buy, a franchise. It is for informational purposes only. In the event of any conflict or difference in interpretation, the language in the ROLLS MANIA ® Franchise Disclosure Document shall prevail. Franchise offering is by prospectus only. An offer to sell a franchise is only commenced by the delivery of the disclosure to you in compliance with the laws that regulate the sale of franchise opportunities. The number of Franchisees functional across the country may change without prior notice.",
    ],
  },
  {
    id: "license",
    title: "License & Site Access",
    eyebrow: "02 — LICENSE AND ACCESS",
    paragraphs: [
      "ROLLS MANIA ® grants you a limited sub-license to access and make personal use of this site and not download (other than page caching) or modify it, or any portion of it, except with express written consent of ROLLS MANIA ®.",
      "This license does not include any resale or commercial use of this site or its contents; any collection and use of any product listings, descriptions, or prices; any derivative use of this site or its contents; any downloading or copying of account information for the benefit of another merchant; or any use of data mining, robots, or similar data gathering and extraction tools.",
      "This site or any portion of this site may not be reproduced, duplicated, copied, sold, resold, visited, or otherwise exploited for any commercial purpose without express written consent of ROLLS MANIA ®.",
      "You may not frame or utilize framing techniques to enclose any trademark, logo, or other proprietary information (including images, text, page layout, or form) of the Site or of ROLLS MANIA ® and its affiliates without express written consent. You may not use any Meta tags or any other hidden text utilizing the Site’s or our name or trademarks without the express written consent of ROLLS MANIA ®. Any unauthorized use terminates the permission or license granted by ROLLS MANIA ®.",
    ],
  },
  {
    id: "account",
    title: "Account & Registration Obligations",
    eyebrow: "03 — ACCOUNT REGISTRATION",
    paragraphs: [
      "All users have to register and log in for placing orders on the Site. You have to keep your account and registration details current and correct for communications related to your purchases from the site.",
      "While applying for a Franchise Enquiry on the Site, you have to keep your account and registration details current and correct.",
    ],
  },
  {
    id: "price",
    title: "Price",
    eyebrow: "04 — PRODUCT PRICING",
    paragraphs: [
      "All the products listed on the Site will be sold at the pricing decided unless otherwise specified. The prices mentioned at the time of ordering will be the prices charged on the date of delivery. Although prices of most products do not fluctuate on a daily basis, some commodity and fresh food prices do change sporadically. Different online portals and websites might show different prices. Prices of any product may change without any prior notice.",
      "The prices mentioned on the website are not final or all-inclusive. Prices may vary according to the location or as per the discretion of the associate, partner, or third-party vendor. Packaging and delivery will be charged extra.",
    ],
  },
  {
    id: "images-colors",
    title: "Images and Colors",
    eyebrow: "05 — PRODUCT IMAGES",
    paragraphs: [
      "We have made every effort to display the images and colors of our products that appear on the Website and Social Media Platforms as accurately as possible. However, as the actual products and colors you see will depend on your monitor, we cannot guarantee that your monitor's display of any color will be accurate.",
    ],
  },
  {
    id: "menu",
    title: "Menu",
    eyebrow: "06 — MENU INFORMATION",
    paragraphs: [
      "The products listed in the menu across India may differ according to regional preferences and availability. The items on the menu may change without any prior notice. Unavailability of any product that is listed on the menu is solely a concern of that particular outlet and ROLLS MANIA ® as a brand will not be held accountable for the same.",
    ],
  },
  {
    id: "packaging",
    title: "Packaging",
    eyebrow: "07 — PACKAGING",
    paragraphs: [
      "ROLLS MANIA ® has maintained a standard packaging structure across all outlets. Packaging charges might be added in the final charges. However, the packaging material might change without any prior notice.",
    ],
  },
  {
    id: "employment",
    title: "Employment Information",
    eyebrow: "08 — EMPLOYMENT",
    paragraphs: [
      "ROLLS MANIA ® is an equal opportunity employer. ROLLS MANIA ® provides equal employment opportunity to qualified persons without regard to race, color, religion, sex, national origin, age, veteran status, disability or other protected status.",
      "ROLLS MANIA ® trains their employees and servers according to service standards important for customers, potential customers, employees and management of the business. However, ROLLS MANIA ® will not be held accountable for misdemeanor or misconduct of any server based on personal disruption, dispute or preference. We each agree that any dispute resolution proceedings will be conducted only on an individual basis and not in a class, consolidated or representative action.",
    ],
  },
  {
    id: "you-agree",
    title: "You Agree and Confirm",
    eyebrow: "09 — YOUR CONFIRMATION",
    list: [
      "That in the event that a non-delivery occurs on account of a mistake by you (i.e. wrong name or address or any other wrong information), any extra cost incurred by ROLLS MANIA ® for redelivery shall be claimed from you.",
      "That you will use the services provided by the Site, its affiliates, consultants and contracted companies, for lawful purposes only and comply with all applicable laws and regulations while using and transacting on the Site.",
      "You will provide authentic and true information in all instances where such information is requested of you. ROLLS MANIA ® reserves the right to confirm and validate the information and other details provided by you at any point of time. If upon confirmation your details are found not to be true, wholly or partly, ROLLS MANIA ® has the right in its sole discretion to reject the registration and debar you from using the Services and/or other affiliated website without prior intimation whatsoever.",
      "That you are accessing the services available on this Site and transacting at your sole risk and are using your best and prudent judgment before entering into any transaction through this Site.",
      "That the address at which delivery of the product ordered by you is to be made will be correct and proper in all respects.",
      "That Veg and Non Veg food is served in all Rolls Mania ® outlets and all employees are trained thoroughly to avoid any errors. However, in the event of any exchange of food, it will be the responsibility of the employee and Rolls Mania ® shall not be held responsible.",
      "That before placing an order you will check the product description carefully. By placing an order for a product you agree to be bound by the conditions of sale included in the item's description.",
      "That any type of food allergies, food sensitivities and palate preferences is a personal subject and ROLLS MANIA ® is not accountable for any harm caused due to such reasons.",
    ],
  },
  {
    id: "prohibited-uses",
    title: "Prohibited Uses",
    eyebrow: "10 — SITE RESTRICTIONS",
    paragraphs: ["You may not use the Site for any of the following purposes:"],
    list: [
      "Disseminating any unlawful, harassing, libelous, abusive, threatening, harmful, vulgar, obscene, or otherwise objectionable material.",
      "Transmitting material that encourages conduct that constitutes a criminal offence or results in civil liability or otherwise breaches any relevant laws, regulations or code of practice.",
      "Gaining unauthorized access to other computer systems.",
      "Interfering with any other person's use or enjoyment of the Site.",
      "Breaching any applicable laws.",
      "Interfering or disrupting networks or websites connected to the Site.",
      "Making, transmitting or storing electronic copies of materials protected by copyright without the permission of the owner.",
    ],
  },
  {
    id: "modification",
    title: "Modification of Terms & Conditions of Service",
    eyebrow: "11 — TERMS UPDATES",
    paragraphs: [
      "We may change the Terms at any time in our sole discretion. The changed Terms will be effective immediately upon posting and, by continuing to use the Website, you agree to the new Terms. You are responsible for staying informed of any changes. If you do not agree to the new Terms, your only remedy is to discontinue use of the Website.",
      "While we may make reasonable efforts to provide accurate and timely information about the ROLLS MANIA ® Brand on the Website, you should not assume that the information provided is always up to date or that the Website contains all the relevant information available.",
      "You can access the latest version of these Terms & Conditions at any given time on the Site. You should regularly review the Terms & Conditions on the Site. In the event the modified Terms & Conditions are not acceptable to you, you should discontinue using the Service. However, if you continue to use the Service, you shall be deemed to have agreed to accept and abide by the modified Terms & Conditions of Use of this Site.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law and Jurisdiction",
    eyebrow: "12 — LEGAL JURISDICTION",
    paragraphs: [
      "This User Agreement shall be construed in accordance with the applicable Laws of India. The Courts at Pune shall have exclusive jurisdiction in any proceedings arising out of this agreement.",
      "Any dispute or difference either in interpretation or otherwise, of any terms of this User Agreement between the parties hereto, shall be referred to an independent arbitrator who will be appointed by ROLLS MANIA ® and whose decision shall be final and binding on the parties hereto. The above arbitration shall be in accordance with the Arbitration and Conciliation Act, 1996 as amended from time to time. The arbitration shall be held in Pune. The High Court of judicature at Pune alone shall have the jurisdiction and the Laws of India shall apply.",
    ],
  },
  {
    id: "reviews",
    title: "Reviews, Feedback, Submissions",
    eyebrow: "13 — USER SUBMISSIONS",
    paragraphs: [
      'All reviews, comments, feedback, postcards, suggestions, ideas, and other submissions disclosed, submitted or offered to the Site on or by this Site or otherwise disclosed, submitted or offered in connection with your use of this Site (collectively, the "Comments") shall be and remain the property of ROLLS MANIA ®.',
      "Such disclosure, submission or offer of any Comments shall constitute an assignment to ROLLS MANIA ® of all worldwide rights, titles and interests in all copyrights and other intellectual properties in the Comments. ROLLS MANIA ® owns exclusively all such rights, titles and interests and shall not be limited in any way in its use, commercial or otherwise, of any Comments.",
      "ROLLS MANIA ® will be entitled to use, reproduce, disclose, modify, adapt, create derivative works from, publish, display and distribute any Comments you submit for any purpose whatsoever, without restriction and without compensating you in any way.",
      "ROLLS MANIA ® is and shall be under no obligation to maintain any Comments in confidence, to pay you any compensation for any Comments, or to respond to any Comments.",
      "You agree that any Comments submitted by you to the Site will not violate this policy or any right of any third party, including copyright, trademark, privacy or other personal or proprietary rights, and will not cause injury to any person or entity. You further agree that no Comments submitted by you to the Website will contain libelous or otherwise unlawful, threatening, abusive or obscene material, software viruses, political campaigning, commercial solicitation, chain letters, mass mailings or any form of spam.",
      "ROLLS MANIA ® does not regularly review posted Comments, but does reserve the right (but not the obligation) to monitor and edit or remove any Comments submitted to the Site. You grant ROLLS MANIA ® the right to use the name that you submit in connection with any Comments.",
      "You agree not to use a false email address, impersonate any person or entity, or otherwise mislead as to the origin of any Comments you submit. You are and shall remain solely responsible for the content of any Comments you make and you agree to indemnify ROLLS MANIA ® and its affiliates for all claims resulting from any Comments you submit. ROLLS MANIA ® and its affiliates take no responsibility and assume no liability for any Comments submitted by you or any third party.",
    ],
  },
  {
    id: "copyright",
    title: "Copyright & Trademark",
    eyebrow: "14 — INTELLECTUAL PROPERTY",
    paragraphs: [
      "ROLLS MANIA ®, its suppliers and licensors expressly reserve all intellectual property rights in all text, programs, products, processes, technology, content and other materials, which appear on this Site. Access to this Website does not confer and shall not be considered as conferring upon anyone any license under any of ROLLS MANIA ® or any third party's intellectual property rights.",
      "All rights, including copyright, in this website are owned by or licensed to ROLLS MANIA ®. Any use of this website or its contents, including copying or storing it in whole or part, other than for your own personal, non-commercial use is prohibited without the permission of ROLLS MANIA ®. You may not modify, distribute or re-post anything on this website for any purpose.",
      "The names and logos and all related product and service names, design marks and slogans are the trademarks or service marks of ROLLS MANIA ®, its affiliates, its partners or its suppliers. All other marks are the property of their respective companies. No trademark or service mark license is granted in connection with the materials contained on this Site. Access to this Site does not authorize anyone to use any name, logo or mark in any manner.",
      "References on this Site to any names, marks, products or services of third parties or hypertext links to third-party sites or information are provided solely as a convenience to you and do not in any way constitute or imply ROLLS MANIA ® endorsement, sponsorship or recommendation of the third party, information, product or service. ROLLS MANIA ® is not responsible for the content of any third-party sites and does not make any representations regarding the content or accuracy of material on such sites. If you decide to link to any such third-party website, you do so entirely at your own risk.",
      "All materials, including images, text, illustrations, designs, icons, photographs, programs, music clips or downloads, video clips and written and other materials that are part of this Website (collectively, the Contents) are intended solely for personal, non-commercial use. You may download or copy the Contents and other downloadable materials displayed on the Website for your personal use only. No right, title or interest in any downloaded materials or software is transferred to you as a result of any such downloading or copying.",
      "You may not reproduce (except as noted above), publish, transmit, distribute, display, modify, create derivative works from, sell or participate in any sale of or exploit in any way, in whole or in part, any of the Contents, the Website or any related software. All software used on this Website is the property of ROLLS MANIA ® or its licensees and suppliers and protected by Indian and international copyright laws.",
      "The Contents and software on this Website may be used only as a shopping resource. Any other use, including the reproduction, modification, distribution, transmission, republication, display, or performance, of the Contents on this Website is strictly prohibited. Unless otherwise noted, all Contents are copyrights, trademarks, and/or other intellectual property owned, controlled or licensed by ROLLS MANIA ®, one of its affiliates or by third parties who have licensed their materials to ROLLS MANIA ® and are protected by Indian and international copyright laws. The compilation (meaning the collection, arrangement, and assembly) of all Contents on this Website is the exclusive property of ROLLS MANIA ® and is also protected by Indian and international copyright laws.",
    ],
  },
  {
    id: "objectionable-material",
    title: "Objectionable Material",
    eyebrow: "15 — CONTENT AND USE",
    paragraphs: [
      "You understand that by using this Site or any services provided on the Site, you may encounter Content that may be deemed by some to be offensive, indecent, or objectionable, which Content may or may not be identified as such. You agree to use the Site and any service at your sole risk and that, to the fullest extent permitted under applicable law, ROLLS MANIA ® and its affiliates shall have no liability to you for Content that may be deemed offensive, indecent, or objectionable to you.",
    ],
  },
  {
    id: "indemnity",
    title: "Indemnity",
    eyebrow: "16 — INDEMNIFICATION",
    paragraphs: [
      "You agree to defend, indemnify and hold harmless ROLLS MANIA ®, its employees, directors, officers, agents and their successors and assigns from and against any and all claims, liabilities, damages, losses, costs and expenses, including attorney's fees, caused by or arising out of claims based upon your actions or inactions, which may result in any loss or liability to ROLLS MANIA ® or any third party.",
      "This includes, but is not limited to, breach of any warranties, representations or undertakings or in relation to the non-fulfillment of any of your obligations under this User Agreement or arising out of your violation of any applicable laws and regulations, including but not limited to Intellectual Property Rights, payment of statutory dues and taxes, claim of libel, defamation, violation of rights of privacy or publicity, loss of service by other subscribers and infringement of intellectual property or other rights. This clause shall survive the expiry or termination of this User Agreement.",
    ],
  },
  {
    id: "termination",
    title: "Termination",
    eyebrow: "17 — TERMINATION",
    paragraphs: [
      "This User Agreement is effective unless and until terminated by either you or ROLLS MANIA ®. You may terminate this User Agreement at any time, provided that you discontinue any further use of this Site.",
      "ROLLS MANIA ® may terminate this User Agreement at any time and may do so immediately without notice, and accordingly deny you access to the Site. Such termination will be without any liability to ROLLS MANIA ®.",
      "Upon any termination of the User Agreement by either you or ROLLS MANIA ®, you must promptly destroy all materials downloaded or otherwise obtained from this Site, as well as all copies of such materials, whether made under the User Agreement or otherwise.",
      "ROLLS MANIA ®'s right to any Comments shall survive any termination of this User Agreement. Any such termination of the User Agreement shall not cancel your obligation to pay for the product already ordered from the Website or affect any liability that may have arisen under the User Agreement.",
    ],
  },
  {
    id: "disclaimer",
    title: "Disclaimer",
    eyebrow: "18 — DISCLAIMER",
    paragraphs: [
      "ROLLS MANIA ®, an entity of GOLDENOAK FOOD AND BEVERAGES PVT. LTD., grants you permission to view this Web site and to print individual pages from this Web site for your own personal, noncommercial use, provided that you agree to and accept without modification the notices, terms, and conditions set forth in this agreement.",
      "You may not modify, copy, distribute, transmit, display, perform, reproduce, publish, license, create derivative works from, transfer, or sell any information, material, software, products or services from this Web site.",
      "Your use of this Web site constitutes your agreement and acceptance without modification of the notices, terms and conditions set forth herein. In addition, as a condition of your use of this Web site, you represent and warrant to ROLLS MANIA ® that you will not use this Web site for any purpose that is unlawful, immoral, or prohibited by these terms, conditions, and notices.",
      "If you do not agree and accept without modification the notices, terms and conditions set forth herein, do not use this Website. Other than this agreement, GOLDENOAK FOOD AND BEVERAGES PVT. LTD., India will not enter into any agreement with you or obligation to you through this Web site, and no attempt to create such an agreement or obligation will be effective.",
    ],
  },
  {
    id: "other-sites",
    title: "Link to Other Sites",
    eyebrow: "19 — EXTERNAL LINKS",
    paragraphs: [
      "This Web site may contain links to other Web sites. Such links are provided for your reference only.",
      "Rolls Mania ® is a Registered Trademark of GOLDENOAK FOOD AND BEVERAGES PVT. LTD. All Rights Reserved.",
    ],
  },
];

export default function TermsAndConditions() {
  const [activeSection, setActiveSection] = useState("acceptance");

  const handleNavigation = (id) => {
    setActiveSection(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className={styles.privacyPage}>
      <section className={styles.hero} aria-labelledby="terms-hero-title">
        <div className={`rm-container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <span className={styles.heroEyebrow}>SUPPORT & LEGAL.</span>

            <h1 id="terms-hero-title" className={styles.heroTitle}>
              <span>TERMS &</span>
              <span className={styles.heroAccent}>CONDITIONS.</span>
            </h1>

            <p className={styles.heroDescription}>
              Please review our Terms and Conditions to understand the rules and
              guidelines for using the Rolls Mania website and services.
            </p>

            <a href="#terms-content" className={styles.heroButton}>
              READ OUR TERMS
              <FiArrowDown aria-hidden="true" />
            </a>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroFoodFrame}>
              <Image
                src="/assets/rolls-mania/privacypolicy/privacybgfood.png"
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

      <section id="terms-content" className={styles.policySection}>
        <div className="rm-container">
          <div className={styles.policyHeading}>
            <span className={styles.sectionLabel}>
              CLEAR GUIDELINES. BETTER EXPERIENCE.
            </span>

            <h2 className={styles.sectionTitle}>
              KNOW OUR
              <span>TERMS & CONDITIONS.</span>
            </h2>

            <p className={styles.sectionDescription}>
              Please read these Terms and Conditions carefully before using our
              website or services.
            </p>
          </div>

          <div className={styles.policyLayout}>
            <aside className={styles.sidebar}>
              <div className={styles.sidebarInner}>
                <span className={styles.sidebarHeading}>NAVIGATE TO</span>

                <nav
                  className={styles.sectionNavigation}
                  aria-label="Terms and conditions sections"
                >
                  {termsSections.map((section, index) => (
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
                    Have questions about our terms? Contact our team for
                    assistance.
                  </p>

                  <a href="/contact">
                    CONTACT US <FiArrowRight />
                  </a>
                </div>
              </div>
            </aside>

            <div className={styles.policyCard}>
              <div className={styles.cardHeader}>
                <div>
                  <span className={styles.cardEyebrow}>ROLLS MANIA</span>
                  <h2>Terms and Conditions</h2>
                  <p>Please review the following information carefully.</p>
                </div>

                <div className={styles.cardIcon}>
                  <FiShield />
                </div>
              </div>

              <div className={styles.policyContent}>
                {termsSections.map((section, index) => (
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
                        <ol className={styles.policyList}>
                          {section.list.map((item, i) => (
                            <li key={`list-${i}`}>{item}</li>
                          ))}
                        </ol>
                      )}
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
