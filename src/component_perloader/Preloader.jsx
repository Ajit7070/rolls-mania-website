// "use client";

// import { useEffect, useRef, useState } from "react";
// import { usePathname } from "next/navigation";
// import styles from "./Preloader.module.css";

// export default function Preloader() {
//   const [loading, setLoading] = useState(true);
//   const pathname = usePathname();
//   const firstLoad = useRef(true);

//   // Initial page load and route changes
//   useEffect(() => {
//     const isInitialLoad = firstLoad.current;
//     firstLoad.current = false;

//     setLoading(true);

//     const timer = setTimeout(
//       () => {
//         setLoading(false);
//       },
//       isInitialLoad ? 900 : 500
//     );

//     return () => clearTimeout(timer);
//   }, [pathname]);

//   // Detect internal link clicks and browser navigation
//   useEffect(() => {
//     const handleLinkClick = (event) => {
//       if (
//         event.defaultPrevented ||
//         event.button !== 0 ||
//         event.metaKey ||
//         event.ctrlKey ||
//         event.shiftKey ||
//         event.altKey
//       )
//         return;

//       const target = event.target;
//       if (!(target instanceof Element)) return;

//       const link = target.closest("a");
//       if (!link) return;

//       const href = link.getAttribute("href");

//       if (
//         !href ||
//         href.startsWith("#") ||
//         link.target === "_blank" ||
//         link.hasAttribute("download")
//       )
//         return;

//       const destination = new URL(href, window.location.href);

//       if (destination.origin !== window.location.origin) return;

//       // Ignore same-page anchor navigation
//       if (
//         destination.pathname === window.location.pathname &&
//         destination.search === window.location.search
//       )
//         return;

//       setLoading(true);
//     };

//     const handlePopState = () => setLoading(true);

//     document.addEventListener("click", handleLinkClick);
//     window.addEventListener("popstate", handlePopState);

//     return () => {
//       document.removeEventListener("click", handleLinkClick);
//       window.removeEventListener("popstate", handlePopState);
//     };
//   }, []);

//   return (
//     <div
//       className={`${styles.preloader} ${
//         loading ? styles.active : styles.hidden
//       }`}
//       aria-hidden={!loading}
//       aria-live="polite"
//     >
//       <div className={styles.loaderContent}>
//         <img
//           src="/assets/rolls-mania/logo/rollsmania-header-logo.png"
//           alt="Rolls Mania"
//           className={styles.logo}
//         />

//         <div className={styles.loaderTrack}>
//           <span className={styles.loaderProgress}></span>
//         </div>

//         <p className={styles.loadingText}>LOADING EXPERIENCE</p>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./Preloader.module.css";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 700);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      className={`${styles.preloader} ${
        loading ? styles.active : styles.hidden
      }`}
      aria-hidden={!loading}
      aria-live="polite"
    >
      <div className={styles.loaderContent}>
        <img
          src="/assets/rolls-mania/logo/rollsmania-header-logo.png"
          alt="Rolls Mania"
          className={styles.logo}
        />

        <div className={styles.loaderTrack}>
          <span className={styles.loaderProgress}></span>
        </div>

        <p className={styles.loadingText}>LOADING EXPERIENCE</p>
      </div>
    </div>
  );
}
