"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "./CustomerFavorites.module.css";

gsap.registerPlugin(ScrollTrigger);

const favourites = [
  {
    id: 1,
    name: "Signature Roll",
    description: "A delicious roll packed with flavour in every bite.",
    image: "/assets/rolls-mania/customer-favorites/favourite-011.png",
    type: "veg",
  },
  {
    id: 2,
    name: "Classic Roll",
    description: "Your favourite flavours, wrapped to perfection.",
    image: "/assets/rolls-mania/customer-favorites/favourite-022.png",
    type: "veg",
  },
  {
    id: 3,
    name: "Special Roll",
    description: "A satisfying bite made for every craving.",
    image: "/assets/rolls-mania/customer-favorites/favourite-03.png",
    type: "non-veg",
  },
  {
    id: 4,
    name: "Tasty Twister",
    description: "A flavourful favourite worth coming back for.",
    image: "/assets/rolls-mania/customer-favorites/favourite-04.png",
    type: "non-veg",
  },
  {
    id: 5,
    name: "Meal Box",
    description: "A complete meal packed with delicious goodness.",
    image: "/assets/rolls-mania/customer-favorites/favourite-055.png",
    type: "veg",
  },
  {
    id: 6,
    name: "Rice Bowl",
    description: "A hearty meal to satisfy your hunger.",
    image: "/assets/rolls-mania/customer-favorites/favourite-066.png",
    type: "veg",
  },
];

export default function CustomerFavorites() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentItem = favourites[activeIndex];

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % favourites.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + favourites.length) % favourites.length,
    );
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".favoritesHeading", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.favorites}
      aria-label="Customer favourites"
    >
      <div
        className={styles.carousel}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsPaused(false);
          }
        }}
      >
        {/* HEADING OVER SLIDE IMAGE */}
        <div className={`${styles.heading} favoritesHeading`}>
          <p className={styles.label}>CUSTOMER FAVOURITES</p>

          <h2 className={styles.title}>THE ONES YOU KEEP COMING BACK FOR.</h2>

          <p className={styles.subtitle}>
            Some favourites never go out of style. Meet the rolls that keep our
            customers coming back for another bite.
          </p>
        </div>

        <div className={styles.slide} key={currentItem.id}>
          <Image
            src={currentItem.image}
            alt={currentItem.name}
            fill
            priority={activeIndex === 0}
            sizes="100vw"
            className={styles.slideImage}
          />

          <div className={styles.gradient} />

          <div className={styles.productContent}>
            <div className={styles.productInfo}>
              <span
                className={`${styles.foodType} ${
                  currentItem.type === "veg" ? styles.veg : styles.nonVeg
                }`}
                aria-label={
                  currentItem.type === "veg" ? "Vegetarian" : "Non vegetarian"
                }
              >
                <span />
                {currentItem.type === "veg" ? "VEG" : "NON-VEG"}
              </span>

              <h3>{currentItem.name}</h3>

              <p>{currentItem.description}</p>

              <Link href="/MenuPage" className={styles.orderButton}>
                ORDER NOW <span>→</span>
              </Link>
            </div>

            <div className={styles.slideCount}>
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <span className={styles.countDivider}>/</span>
              <span>{String(favourites.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          className={`${styles.arrow} ${styles.prev}`}
          onClick={prevSlide}
          aria-label="Previous favourite"
        >
          ←
        </button>

        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          onClick={nextSlide}
          aria-label="Next favourite"
        >
          →
        </button>

        <div className={styles.dots}>
          {favourites.map((item, index) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className={`${styles.dot} ${
                activeIndex === index ? styles.activeDot : ""
              }`}
              aria-label={`Show slide ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
