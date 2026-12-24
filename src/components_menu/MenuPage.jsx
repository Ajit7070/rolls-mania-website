"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiArrowDown,
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiX,
} from "react-icons/fi";

import styles from "./MenuPage.module.css";

gsap.registerPlugin(ScrollTrigger);

const menuCategories = [
  {
    id: "new-arrivals",
    label: "New Arrivals",
    short: "New Arrivals",
    alt: "New arrival signature rolls",
    image: "/assets/rolls-mania/menu_page/menu-categories/01-new-arrivals.webp",
  },
  {
    id: "crunchy-wraps",
    label: "Exclusive Crunchy Wraps",
    short: "Crunchy Wraps",
    alt: "Exclusive crunchy wraps",
    image:
      "/assets/rolls-mania/menu_page/menu-categories/02-crunchy-wraps.webp",
  },
  {
    id: "pocket-friendly",
    label: "Pocket Friendly Bites",
    short: "Pocket Bites",
    alt: "Pocket friendly rolls and bites",
    image: "/assets/rolls-mania/menu_page/menu-categories/03-pocket-bites.webp",
  },
  {
    id: "fusion-bites",
    label: "Popular Fusion Bites",
    short: "Fusion Bites",
    alt: "Popular fusion rolls",
    image: "/assets/rolls-mania/menu_page/menu-categories/04-fusion-bites.webp",
  },
  {
    id: "spicy-delight",
    label: "Spicy Delight",
    short: "Spicy Delight",
    alt: "Spicy signature rolls",
    image:
      "/assets/rolls-mania/menu_page/menu-categories/05-spicy-delight.webp",
  },
  {
    id: "all-day-bites",
    label: "All Day Bites",
    short: "All Day Bites",
    alt: "All day favourite rolls",
    image:
      "/assets/rolls-mania/menu_page/menu-categories/06-all-day-bites.webp",
  },
  {
    id: "king-size-bites",
    label: "King Size Bites",
    short: "King Size Bites",
    alt: "King size loaded rolls",
    image:
      "/assets/rolls-mania/menu_page/menu-categories/07-king-size-bites.webp",
  },
  {
    id: "meal-boxes",
    label: "Meal Box & Rice Bowls",
    short: "Meal Boxes",
    alt: "Meal boxes and rice bowls",
    image: "/assets/rolls-mania/menu_page/menu-categories/08-meal-boxes.webp",
  },
  {
    id: "saver-mania",
    label: "Saver Mania",
    short: "Saver Mania",
    alt: "Saver Mania meal combinations",
    image: "/assets/rolls-mania/menu_page/menu-categories/09-saver-mania.webp",
  },
  {
    id: "upgrade-your-roll",
    label: "Upgrade Your Roll",
    short: "Upgrades",
    alt: "Dips and extras to upgrade a roll",
    image: "/assets/rolls-mania/menu_page/menu-categories/10-upgrades.webp",
  },
  {
    id: "brew",
    label: "Brew",
    short: "Brew",
    alt: "Cold drinks and frappes",
    image: "/assets/rolls-mania/menu_page/menu-categories/11-brew.webp",
  },
  {
    id: "fries-mania",
    label: "Fries Mania",
    short: "Fries Mania",
    alt: "Loaded fries",
    image: "/assets/rolls-mania/menu_page/menu-categories/12-fries-mania1.webp",
  },
  {
    id: "sides",
    label: "Sides",
    short: "Sides",
    alt: "Sides and snacks",
    image: "/assets/rolls-mania/menu_page/menu-categories/13-sides.webp",
  },
  {
    id: "make-it-a-meal",
    label: "Make It A Meal",
    short: "Make It A Meal",
    alt: "Drink and fries meal add-ons",
    image:
      "/assets/rolls-mania/menu_page/menu-categories/14-make-it-a-meal.webp",
  },
  {
    id: "combos",
    label: "Combos",
    short: "Combos",
    alt: "Rolls Mania combo meals",
    image: "/assets/rolls-mania/menu_page/menu-categories/15-combos.webp",
  },
];

const sections = [
  {
    id: "new-arrivals",
    title: "New Arrivals",
    subtitle: "Fresh additions to your favourite menu.",
    featured: true,
    items: [
      ["Amritsari Chole Roll", true],
      ["Rajma Masala Roll", true],
      ["Harabara Kebab Roll", true],
      ["Chicken Seekh Kebab Roll", true],
      ["Chicken Kathi Kebab Roll", true],
      ["Tandoori Chicken Tikka Roll", true],
      ["Chicken Tikka Masala Roll", true],
      ["Mutton Seekh Roll", true],
      ["Mutton Kheema Roll", true],
      ["Mutton Galouti Roll", false],
    ],
  },
  {
    id: "crunchy-wraps",
    title: "Exclusive Crunchy Wraps",
    subtitle: "A crunchy twist. A whole lot of goodness.",
    banner: true,
    items: [
      ["Veg Crunchy Wrap", false],
      ["Chicken Crunchy Wrap", false],
    ],
  },
  {
    id: "pocket-friendly",
    title: "Pocket Friendly Bites",
    subtitle: "Delicious bites for every mood.",
    featured: true,
    items: [
      ["Aloo Fry Roll", true],
      ["Aloo Chilly Roll", true],
      ["Mix Veg Roll", true],
      ["Egg Omelette Roll", false],
      ["Double Egg Omelette Roll", false],
    ],
  },
  {
    id: "fusion-bites",
    title: "Popular Fusion Bites",
    subtitle: "Classic favourites with a flavour-packed twist.",
    items: [
      ["Aloo Cheese Roll", true],
      ["Veg Cheese Roll", true],
      ["Veg Paneer Roll", true],
      ["Cheesy Corn Roll", true],
      ["Paneer Mayonnaise Roll", true],
      ["Paneer Mughlai Roll", true],
      ["Soya Chaap Mughlai Roll", true],
      ["Chicken Mayonnaise Roll", true],
      ["Chicken Mughlai Roll", true],
      ["Chicken Cheese Roll", true],
      ["Cheesy BBQ Chicken Roll", true],
      ["Cheesy BBQ Paneer Roll", true],
      ["Butter Chicken Roll", true],
      ["Paneer Makhani Roll", true],
      ["Soya Chaap Makhani Roll", true],
      ["Cheesy BBQ Soya Chaap Roll", true],
    ],
  },
  {
    id: "spicy-delight",
    title: "Spicy Delight",
    subtitle: "Turn up the heat with bold, spicy flavours.",
    items: [
      ["Mushroom Chilly Roll", true],
      ["Cheese Chilly Manchurian Roll", true],
      ["Paneer Chilly Roll", true],
      ["Paneer Bhuna Roll", true],
      ["Soya Chaap Bhuna Roll", true],
      ["Chicken Chilly Roll", true],
      ["Chicken Bhuna Roll", true],
    ],
  },
  {
    id: "all-day-bites",
    title: "All Day Bites",
    subtitle: "Goodness worth coming back to, any time of day.",
    items: [
      ["Paneer Masala Roll", true],
      ["Soya Chaap Masala Roll", true],
      ["Mushroom Masala Roll", true],
      ["Cheese Masala Roll", true],
      ["Paneer Hot Garlic Roll", true],
      ["Paneer Hariyali Roll", true],
      ["Chicken Fry Roll", true],
      ["Chicken Kheema Roll", true],
      ["Chicken Hot Garlic Roll", true],
      ["Chicken Hariyali Roll", true],
    ],
  },
  {
    id: "king-size-bites",
    title: "King Size Bites",
    subtitle: "Big cravings call for bigger bites.",
    items: [
      ["Paneer Cheese Masala Roll", false],
      ["Double Omelette Chicken Roll", false],
      ["Double Chicken Roll", false],
      ["Double Chicken Omelette Roll", false],
      ["Double Omelette Double Chicken Roll", false],
    ],
  },
  {
    id: "meal-boxes",
    title: "Meal Box & Rice Bowls",
    subtitle: "A hearty meal, ready to roll with you.",
    items: [
      ["Amritsari Chole Meal Box", false],
      ["Rajma Masala Meal Box", false],
      ["Paneer Mughlai Meal Box", false],
      ["Paneer Bhuna Meal Box", false],
      ["Paneer Makhani Meal Box", false],
      ["Chicken Kheema Meal Box", false],
      ["Chicken Mughlai Meal Box", false],
      ["Chicken Bhuna Meal Box", false],
      ["Butter Chicken Meal Box", false],
      ["Mutton Galouti Meal Box", false],
      ["Amritsari Chole Rice Box", false],
      ["Rajma Masala Rice Box", false],
      ["Dal Makhani Rice Box", false],
      ["Paneer Bhuna Rice Box", false],
      ["Paneer Makhani Rice Box", false],
      ["Chicken Bhuna Rice Box", false],
      ["Butter Chicken Rice Box", false],
      ["Mutton Galouti Rice Box", false],
    ],
  },
  {
    id: "saver-mania",
    title: "Saver Mania",
    subtitle: "More favourites together. More reasons to smile.",
    items: [
      ["Paneer Masala Saver Mania", false],
      ["Paneer Mughlai Saver Mania", false],
      ["Paneer Chilli Saver Mania", false],
      ["Cheesy BBQ Paneer Saver Mania", false],
      ["Chicken Chilli Saver Mania", false],
      ["Chicken Mughlai Saver Mania", false],
      ["Chicken Bhuna Saver Mania", false],
      ["Butter Chicken Saver Mania", false],
      ["Cheesy BBQ Chicken Saver Mania", false],
      ["Paneer Masala Roll + Cheesy BBQ Paneer Roll Saver Mania", false],
      ["Paneer Mughlai Roll + Paneer Chilli Roll Saver Mania", false],
      ["Chicken Mughlai Roll + Cheesy BBQ Chicken Roll Saver Mania", false],
      ["Chicken Bhuna Roll + Butter Chicken Roll Saver Mania", false],
    ],
  },
  {
    id: "upgrade-your-roll",
    title: "Upgrade Your Roll",
    subtitle: "Make your favourite roll even more you.",
    compact: true,
    items: [
      ["Tang Sauce", false],
      ["Hot Garlic Dip", false],
      ["Salsa Dip", false],
      ["Cheese Dip", false],
      ["Mayonnaise", false],
      ["Cheese", false],
      ["Peri Peri", false],
      ["Egg", false],
    ],
  },
  {
    id: "brew",
    title: "Brew",
    subtitle: "Cool sips and creamy treats.",
    compact: true,
    items: [
      ["Iced Tea (Peach / Lemon)", false],
      ["Watermelon Iced Tea", false],
      ["Bubblegum Iced Tea", false],
      ["Cold Coffee", false],
      ["Hazelnut Cold Coffee", false],
      ["Irish Cold Coffee", false],
      ["Blue Lagoon", false],
      ["Mint Mojito", false],
      ["Pink Tango", false],
      ["Strawberry Frappe", false],
      ["Butterscotch Frappe", false],
      ["Blueberry Frappe", false],
      ["Chocolate Frappe", false],
    ],
  },
  {
    id: "fries-mania",
    title: "Fries Mania",
    subtitle: "Fries with a Mania-sized personality.",
    featured: true,
    items: [
      ["French Fries", false],
      ["Peri Peri Fries", false],
      ["Cheesy Barbeque Fries", false],
      ["Chilly Garlic Jalapeno Fries", false],
      ["Butter Chicken Fries", false],
      ["Punjabi Fries", false],
    ],
  },
  {
    id: "sides",
    title: "Sides",
    subtitle: "Little extras. Big-time snacking.",
    items: [
      ["Chilli Garlic Poppers", false],
      ["Cheese Poppers", false],
      ["Chicken Popcorn", false],
      ["Chicken Cheese Nuggets", false],
      ["Nachos", false],
      ["Salsa Nachos", false],
      ["Punjabi Nachos", false],
      ["Butter Chicken Nachos", false],
    ],
  },
  {
    id: "make-it-a-meal",
    title: "Make It A Meal",
    subtitle: "Add a little extra to your favourite.",
    items: [
      ["Iced Tea + French Fries", false],
      ["Cold Coffee + French Fries", false],
    ],
  },
  {
    id: "combos",
    title: "Combos",
    subtitle: "Good food is even better together.",
    items: [
      ["Stag Combo", false],
      ["Couple Combo", false],
      ["Family Combo", false],
    ],
  },
];

const popularCards = [
  { name: "Veg Crunchy Wrap", alt: "Veg crunchy wrap" },
  { name: "Chicken Crunchy Wrap", alt: "Chicken crunchy wrap" },
  { name: "Chicken Cheese Roll", alt: "Chicken cheese roll" },
  { name: "Butter Chicken Fries", alt: "Butter chicken fries" },
];

function FoodPlaceholder({ name, className = "" }) {
  return (
    <div
      className={`${styles.foodPlaceholder} ${className}`}
      role="img"
      aria-label={name}
      data-food-placeholder
    >
      <span className={styles.placeholderRing} aria-hidden="true" />
      <span className={styles.placeholderText}>{name}</span>
    </div>
  );
}

const menuItemImages = {
  // =========================================
  // 01. NEW ARRIVALS
  // =========================================
  "Amritsari Chole Roll":
    "/assets/rolls-mania/menu_page/category-menus/new-arrivals/IMG -9.webp",
  "Rajma Masala Roll":
    "/assets/rolls-mania/menu_page/category-menus/new-arrivals/IMG -10.webp",
  "Harabara Kebab Roll":
    "/assets/rolls-mania/menu_page/category-menus/new-arrivals/IMG -11.webp",
  "Chicken Seekh Kebab Roll":
    "/assets/rolls-mania/menu_page/category-menus/new-arrivals/IMG -12.webp",
  "Chicken Kathi Kebab Roll":
    "/assets/rolls-mania/menu_page/category-menus/new-arrivals/IMG -13.webp",
  "Tandoori Chicken Tikka Roll":
    "/assets/rolls-mania/menu_page/category-menus/new-arrivals/IMG -14.webp",
  "Chicken Tikka Masala Roll":
    "/assets/rolls-mania/menu_page/category-menus/new-arrivals/IMG -15.webp",
  "Mutton Seekh Roll":
    "/assets/rolls-mania/menu_page/category-menus/new-arrivals/IMG -16.webp",
  "Mutton Kheema Roll":
    "/assets/rolls-mania/menu_page/category-menus/new-arrivals/IMG -17.webp",
  "Mutton Galouti Roll":
    "/assets/rolls-mania/menu_page/category-menus/new-arrivals/IMG -18.webp",

  // =========================================
  // 02. EXCLUSIVE CRUNCHY WRAPS
  // =========================================
  "Veg Crunchy Wrap":
    "/assets/rolls-mania/menu_page/category-menus/crunchy-wraps/IMG -28.webp",
  "Chicken Crunchy Wrap":
    "/assets/rolls-mania/menu_page/category-menus/crunchy-wraps/IMG -30.webp",

  // =========================================
  // 03. POCKET FRIENDLY BITES
  // =========================================
  "Aloo Fry Roll":
    "/assets/rolls-mania/menu_page/category-menus/pocket-friendly/IMG -37.webp",
  "Aloo Chilly Roll":
    "/assets/rolls-mania/menu_page/category-menus/pocket-friendly/IMG -38.webp",
  "Mix Veg Roll":
    "/assets/rolls-mania/menu_page/category-menus/pocket-friendly/IMG -39.webp",
  "Egg Omelette Roll":
    "/assets/rolls-mania/menu_page/category-menus/pocket-friendly/IMG -40.webp",
  "Double Egg Omelette Roll":
    "/assets/rolls-mania/menu_page/category-menus/pocket-friendly/IMG -41.webp",

  // =========================================
  // 04. POPULAR FUSION BITES
  // =========================================
  "Aloo Cheese Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -1.webp",
  "Veg Cheese Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -2.webp",
  "Veg Paneer Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -3.webp",
  "Cheesy Corn Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -4.webp",
  "Paneer Mayonnaise Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -5.webp",
  "Paneer Mughlai Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -6.webp",
  "Soya Chaap Mughlai Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -7.webp",
  "Chicken Cheese Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -8.webp",
  "Chicken Mayonnaise Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -42.webp",
  "Chicken Mughlai Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -43.webp",
  "Cheesy BBQ Chicken Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -44.webp",
  "Cheesy BBQ Paneer Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -45.webp",
  "Butter Chicken Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -46.webp",
  "Paneer Makhani Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -47.webp",
  "Soya Chaap Makhani Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -48.webp",
  "Cheesy BBQ Soya Chaap Roll":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -49.webp",

  // =========================================
  // 05. SPICY DELIGHT
  // =========================================
  "Mushroom Chilly Roll":
    "/assets/rolls-mania/menu_page/category-menus/spicy-delight/IMG -32.webp",
  "Cheese Chilly Manchurian Roll":
    "/assets/rolls-mania/menu_page/category-menus/spicy-delight/IMG -33.webp",
  "Paneer Chilly Roll":
    "/assets/rolls-mania/menu_page/category-menus/spicy-delight/IMG -34.webp",
  "Paneer Bhuna Roll":
    "/assets/rolls-mania/menu_page/category-menus/spicy-delight/IMG -35.webp",
  "Soya Chaap Bhuna Roll":
    "/assets/rolls-mania/menu_page/category-menus/spicy-delight/IMG -36.webp",
  "Chicken Chilly Roll":
    "/assets/rolls-mania/menu_page/category-menus/spicy-delight/IMG -33.webp",
  "Chicken Bhuna Roll":
    "/assets/rolls-mania/menu_page/category-menus/spicy-delight/IMG -35.webp",

  // =========================================
  // 06. ALL DAY BITES
  // =========================================
  "Paneer Masala Roll":
    "/assets/rolls-mania/menu_page/category-menus/all-day-bites/IMG -19.webp",
  "Soya Chaap Masala Roll":
    "/assets/rolls-mania/menu_page/category-menus/all-day-bites/IMG -20.webp",
  "Mushroom Masala Roll":
    "/assets/rolls-mania/menu_page/category-menus/all-day-bites/IMG -21.webp",
  "Cheese Masala Roll":
    "/assets/rolls-mania/menu_page/category-menus/all-day-bites/IMG -22.webp",
  "Paneer Hot Garlic Roll":
    "/assets/rolls-mania/menu_page/category-menus/all-day-bites/IMG -23.webp",
  "Paneer Hariyali Roll":
    "/assets/rolls-mania/menu_page/category-menus/all-day-bites/IMG -24.webp",
  "Chicken Fry Roll":
    "/assets/rolls-mania/menu_page/category-menus/all-day-bites/IMG -25.webp",
  "Chicken Kheema Roll":
    "/assets/rolls-mania/menu_page/category-menus/all-day-bites/IMG -26.webp",
  "Chicken Hot Garlic Roll":
    "/assets/rolls-mania/menu_page/category-menus/all-day-bites/IMG -27.webp",
  "Chicken Hariyali Roll":
    "/assets/rolls-mania/menu_page/category-menus/all-day-bites/IMG -24.webp",

  // =========================================
  // 07. KING SIZE BITES
  // =========================================
  "Paneer Cheese Masala Roll":
    "/assets/rolls-mania/menu_page/category-menus/king-size-bites/IMG -51.webp",
  "Double Omelette Chicken Roll":
    "/assets/rolls-mania/menu_page/category-menus/king-size-bites/IMG -52.webp",
  "Double Chicken Roll":
    "/assets/rolls-mania/menu_page/category-menus/king-size-bites/IMG -53.webp",
  "Double Chicken Omelette Roll":
    "/assets/rolls-mania/menu_page/category-menus/king-size-bites/IMG -54.webp",
  "Double Omelette Double Chicken Roll":
    "/assets/rolls-mania/menu_page/category-menus/king-size-bites/IMG -55.webp",

  // =========================================
  // 08. MEAL BOX & RICE BOWLS
  // =========================================
  "Amritsari Chole Meal Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",
  "Rajma Masala Meal Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",
  "Paneer Mughlai Meal Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-paneer.webp",
  "Paneer Bhuna Meal Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-paneer.webp",
  "Paneer Makhani Meal Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-paneer.webp",
  "Chicken Kheema Meal Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",
  "Chicken Mughlai Meal Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",
  "Chicken Bhuna Meal Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",
  "Butter Chicken Meal Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",
  "Mutton Galouti Meal Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",

  "Amritsari Chole Rice Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",
  "Rajma Masala Rice Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",
  "Dal Makhani Rice Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",
  "Paneer Bhuna Rice Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-paneer.webp",
  "Paneer Makhani Rice Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-paneer.webp",
  "Chicken Bhuna Rice Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",
  "Butter Chicken Rice Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",
  "Mutton Galouti Rice Box":
    "/assets/rolls-mania/menu_page/category-menus/meal-boxes/meal-box-general.webp",

  // =========================================
  // 09. SAVER MANIA
  // Reusing existing roll photographs temporarily
  // =========================================
  "Paneer Masala Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/all-day-bites/IMG -19.webp",
  "Paneer Mughlai Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -6.webp",
  "Paneer Chilli Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/spicy-delight/IMG -34.webp",
  "Cheesy BBQ Paneer Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -45.webp",
  "Chicken Chilli Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/spicy-delight/IMG -33.webp",
  "Chicken Mughlai Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -43.webp",
  "Chicken Bhuna Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/spicy-delight/IMG -35.webp",
  "Butter Chicken Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -46.webp",
  "Cheesy BBQ Chicken Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -44.webp",
  "Paneer Masala Roll + Cheesy BBQ Paneer Roll Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -45.webp",
  "Paneer Mughlai Roll + Paneer Chilli Roll Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -6.webp",
  "Chicken Mughlai Roll + Cheesy BBQ Chicken Roll Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -44.webp",
  "Chicken Bhuna Roll + Butter Chicken Roll Saver Mania":
    "/assets/rolls-mania/menu_page/category-menus/fusion-bites/IMG -46.webp",

  // =========================================
  // 10. UPGRADE YOUR ROLL
  // Keep placeholders until suitable photos arrive

  // =========================================
  // 11. BREW
  // =========================================
  "Iced Tea (Peach / Lemon)":
    "/assets/rolls-mania/menu_page/category-menus/brew/Social M - 26.webp",

  "Cold Coffee":
    "/assets/rolls-mania/menu_page/category-menus/brew/cold coffee.webp",

  "Blue Lagoon":
    "/assets/rolls-mania/menu_page/category-menus/brew/PHOTO-26.webp",

  "Strawberry Frappe":
    "/assets/rolls-mania/menu_page/category-menus/brew/Social M - 23.webp",

  // Other Brew items will use placeholders.

  // =========================================
  // 12. FRIES MANIA
  // =========================================
  "French Fries":
    "/assets/rolls-mania/menu_page/category-menus/fries-mania/12-fries-mania1.webp",

  "Peri Peri Fries":
    "/assets/rolls-mania/menu_page/category-menus/fries-mania/fries.webp",

  // Other Fries Mania items will use placeholders.

  // =========================================
  // 13. SIDES
  // Keep placeholders until suitable photos arrive.

  // =========================================
  // 14. MAKE IT A MEAL
  // Keep placeholders until suitable photos arrive.

  // =========================================
  // 15. COMBOS
  // Keep placeholders until suitable photos arrive.
};

function MenuItem({ item, index }) {
  const [name, availableWithEgg] = item;
  const imageSrc = menuItemImages[name];

  return (
    <article className={styles.menuItem} key={`${name}-${index}`}>
      <div className={styles.itemVisual}>
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={name}
            width={600}
            height={600}
            className={styles.menuItemPhoto}
            unoptimized
          />
        ) : (
          <FoodPlaceholder name={`Food image: ${name}`} />
        )}
      </div>

      <h3>{name}</h3>

      {availableWithEgg && <p className={styles.eggNote}>Available with egg</p>}
    </article>
  );
}

export default function Menu() {
  const menuRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);

  useLayoutEffect(() => {
    const root = menuRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reducedMotion) return;

      root.querySelectorAll("[data-menu-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      root.querySelectorAll("[data-menu-section]").forEach((section) => {
        gsap.fromTo(
          section.querySelectorAll(".menuCardReveal"),
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.045,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              once: true,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  // Crunchy Wraps keeps its original scroll functionality.
  // const handleCategoryClick = (category) => {

  //   if (category.id === "crunchy-wraps") {
  //     setActiveCategory(null);
  //     scrollToSection("crunchy-wraps");
  //     return;
  //   }

  // Find the matching menu section and open its items in a popup.
  //   const selectedSection = sections.find(
  //     (section) => section.id === category.id
  //   );

  //   if (selectedSection) {
  //     setActiveCategory(selectedSection);
  //   }
  // };

  const handleCategoryClick = (category) => {
    const selectedSection = sections.find(
      (section) => section.id === category.id,
    );

    if (selectedSection) {
      setActiveCategory(selectedSection);
    }
  };

  const openMenuItemPopup = (item) => {
    const [name, availableWithEgg] = item;

    setSelectedMenuItem({
      name,
      availableWithEgg,
      imageSrc: menuItemImages[name],
    });
  };

  const closeMenuItemPopup = () => {
    setSelectedMenuItem(null);
  };

  const closeCategoryPopup = () => {
    setSelectedMenuItem(null);
    setActiveCategory(null);
  };

  // Lock background scrolling and support the Escape key.
  useEffect(() => {
    if (!activeCategory) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeCategoryPopup();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [activeCategory]);

  return (
    <main ref={menuRef} className={styles.menuPage}>
      {/* HERO */}
      <section className={styles.hero} aria-labelledby="menu-hero-title">
        <div className={styles.heroTexture} aria-hidden="true" />
        <div className={`rm-container ${styles.heroInner}`}>
          <div className={styles.heroCopy} data-menu-reveal>
            <span className={styles.eyebrow}>
              FRESH INGREDIENTS. BOLD FLAVOURS.
            </span>

            <h1 id="menu-hero-title" className={styles.heroTitle}>
              <span>YOUR CRAVINGS.</span>
              <span className={styles.heroAccent}>OUR SPECIALITY.</span>
            </h1>

            <p>
              From timeless favourites to unexpected flavour combinations,
              discover a menu built for every appetite.
            </p>

            <a className={styles.heroButton} href="#menu-categories">
              FIND YOUR FAVOURITE <FiArrowDown aria-hidden="true" />
            </a>
          </div>

          <div className={styles.heroVisual} data-menu-reveal>
            <div className={styles.heroFoodFrame}>
              <Image
                src="/assets/rolls-mania/menu_page/menu-hero-food2.webp"
                alt="Rolls Mania signature wraps, loaded fries, dipping sauce and food packaging"
                width={1400}
                height={1100}
                priority
                unoptimized
                className={styles.heroFoodImage}
              />
            </div>
            {/* <span
              className={`${styles.doodle} ${styles.doodleOne}`}
              aria-hidden="true"
            >
              ✳
            </span> */}
            {/* <span
              className={`${styles.doodle} ${styles.doodleTwo}`}
              aria-hidden="true"
            >
              ✦
            </span>
            <span className={styles.handwritten} aria-hidden="true">
              Good Food.
              <br />
              Good Mood.
            </span> */}
          </div>
        </div>
        <div className={styles.heroBottomEdge} aria-hidden="true" />
      </section>

      {/* CATEGORY HUB */}
      <section
        id="menu-categories"
        className={styles.categoryHub}
        aria-labelledby="category-hub-title"
      >
        <div className="rm-container">
          <div className={styles.hubIntro} data-menu-reveal>
            <span className={styles.sectionLabel}>FIND YOUR FAVOURITE</span>
            <h2 id="category-hub-title" className={styles.sectionTitle}>
              WHAT ARE YOU <span>CRAVING?</span>
            </h2>
            <p>Pick a category and roll straight to the good stuff.</p>
          </div>

          <nav className={styles.categoryGrid} aria-label="Menu categories">
            {menuCategories.map((category, index) => (
              // <button
              //   className={styles.categoryButton}
              //   key={category.id}
              //   type="button"
              //   onClick={() => scrollToSection(category.id)}
              //   aria-label={`Jump to ${category.label}`}
              // >
              <button
                className={styles.categoryButton}
                key={category.id}
                type="button"
                onClick={() => handleCategoryClick(category)}
                aria-label={`Open ${category.label} menu`}
              >
                <span className={styles.categoryImageWrap}>
                  <Image
                    src={category.image}
                    alt={category.alt}
                    width={500}
                    height={500}
                    className={styles.categoryPhoto}
                    unoptimized
                  />

                  <span className={styles.categoryNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>

                <span className={styles.categoryName}>{category.short}</span>
              </button>
            ))}
          </nav>
          <div className={styles.hubArrow} aria-hidden="true">
            <FiArrowDown />
          </div>
        </div>
      </section>

      {/* CATEGORY MENU POPUP */}
      {/* {activeCategory && activeCategory.id !== "crunchy-wraps" && ( */}
      {activeCategory && (
        <div className={styles.menuModalOverlay} onClick={closeCategoryPopup}>
          <div
            className={styles.menuModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Popup header */}
            <div className={styles.menuModalHeader}>
              <div>
                <span className={styles.menuModalEyebrow}>
                  FIND YOUR FAVOURITE
                </span>

                <h2 id="category-modal-title" className={styles.menuModalTitle}>
                  {activeCategory.title}
                </h2>

                <p className={styles.menuModalSubtitle}>
                  {activeCategory.subtitle}
                </p>
              </div>

              <button
                type="button"
                className={styles.menuModalClose}
                onClick={closeCategoryPopup}
                aria-label="Close category menu"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            {/* Selected category menu items */}
            <div className={styles.menuModalBody}>
              <div className={styles.menuModalItems}>
                {activeCategory.items.map((item, index) => (
                  <div
                    className={styles.menuModalItem}
                    key={`${activeCategory.id}-${item[0]}`}
                    onClick={() => openMenuItemPopup(item)}
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${item[0]}`}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openMenuItemPopup(item);
                      }
                    }}
                  >
                    <MenuItem item={item} index={index} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* INDIVIDUAL MENU ITEM POPUP */}
      {selectedMenuItem &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className={styles.itemDetailOverlay}
            onClick={closeMenuItemPopup}
          >
            <div
              className={styles.itemDetailModal}
              role="dialog"
              aria-modal="true"
              aria-labelledby="item-detail-title"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className={styles.itemDetailClose}
                onClick={closeMenuItemPopup}
                aria-label="Close item preview"
              >
                <FiX />
              </button>

              <div className={styles.itemDetailImage}>
                {selectedMenuItem.imageSrc ? (
                  <Image
                    src={selectedMenuItem.imageSrc}
                    alt={selectedMenuItem.name}
                    width={1000}
                    height={1000}
                    unoptimized
                  />
                ) : (
                  <FoodPlaceholder name={selectedMenuItem.name} />
                )}
              </div>

              <div className={styles.itemDetailContent}>
                <h2 id="item-detail-title">{selectedMenuItem.name}</h2>

                {selectedMenuItem.availableWithEgg && <p>Available with egg</p>}
              </div>
            </div>
          </div>,
          document.body,
        )}

      {/* MENU SECTIONS */}
      {/* <div className={styles.menuSections}>
        {sections.map((section, sectionIndex) => (
          <section
            id={section.id}
            className={`${styles.menuSection} ${
              section.banner ? styles.wrapSection : ""
            } ${section.compact ? styles.compactSection : ""}`}
            key={section.id}
            data-menu-section
            aria-labelledby={`${section.id}-title`}
          >
            {section.banner ? (
              <div className={`rm-container ${styles.bannerContainer}`}>
                <div className={styles.crunchyBanner} data-menu-reveal>
                  <div className={styles.bannerCopy}>
                    <span className={styles.bannerEyebrow}>
                      CRUNCH INTO HAPPINESS
                    </span>
                    <h2 id={`${section.id}-title`}>{section.title}</h2>
                    <p>{section.subtitle}</p>
                    <a
                      href="#crunchy-wraps-items"
                      className={styles.lightButton}
                    >
                      VIEW WRAPS <FiArrowRight aria-hidden="true" />
                    </a>
                  </div>

                  <div className={styles.bannerFood}>
                    <Image
                      src="/assets/rolls-mania/menu_page/crunchy-wrap-food.webp"
                      alt="Rolls Mania exclusive crunchy wraps in branded packaging"
                      width={1144}
                      height={1375}
                      priority
                      unoptimized
                      className={styles.bannerFoodImage}
                    />

                    <span className={styles.bannerDoodle} aria-hidden="true">
                      ✧
                    </span>
                  </div>
                </div>
                <div id="crunchy-wraps-items" className={styles.bannerItems}>
                  {section.items.map((item, index) => (
                    <MenuItem item={item} index={index} key={item[0]} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="rm-container">
                <div className={styles.sectionHeading} data-menu-reveal>
                  <div>
                    <span className={styles.sectionLabel}>
                      {sectionIndex === 0
                        ? "ROLLIN' INTO SOMETHING NEW"
                        : `ROLLS MANIA · ${String(sectionIndex + 1).padStart(
                            2,
                            "0"
                          )}`}
                    </span>
                    <h2
                      id={`${section.id}-title`}
                      className={styles.sectionTitle}
                    >
                      {section.title}
                    </h2>
                    <p>{section.subtitle}</p>
                  </div>
                  {section.featured && (
                    <a href={`#${section.id}-all`} className={styles.viewAll}>
                      VIEW ALL <FiArrowRight aria-hidden="true" />
                    </a>
                  )}
                </div>

                {section.featured ? (
                  <div className={styles.featuredRail}>
                    <button
                      type="button"
                      className={styles.railArrow}
                      aria-label={`Scroll ${section.title} items left`}
                      onClick={() =>
                        document
                          .getElementById(`${section.id}-track`)
                          ?.scrollBy({ left: -280, behavior: "smooth" })
                      }
                    >
                      <FiChevronLeft />
                    </button>
                    <div
                      className={styles.featuredTrack}
                      id={`${section.id}-track`}
                    >
                      {section.items.map((item, index) => (
                        <div
                          className={`${styles.featuredCard} menuCardReveal`}
                          key={item[0]}
                        >
                          <MenuItem item={item} index={index} />
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      className={styles.railArrow}
                      aria-label={`Scroll ${section.title} items right`}
                      onClick={() =>
                        document
                          .getElementById(`${section.id}-track`)
                          ?.scrollBy({ left: 280, behavior: "smooth" })
                      }
                    >
                      <FiChevronRight />
                    </button>
                  </div>
                ) : (
                  <div
                    className={`${styles.itemsGrid} ${
                      section.compact ? styles.compactItemsGrid : ""
                    }`}
                    id={`${section.id}-all`}
                  >
                    {section.items.map((item, index) => (
                      <div
                        className={`${styles.gridCard} menuCardReveal`}
                        key={item[0]}
                      >
                        <MenuItem item={item} index={index} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        ))}
      </div> */}

      {/* FINAL CTA */}
      <section className={styles.finalCta} aria-labelledby="menu-cta-title">
        <div className={`rm-container ${styles.finalCtaInner}`}>
          <div className={styles.finalCtaCopy} data-menu-reveal>
            <span className={styles.sectionLabel}>
              YOUR NEXT FAVOURITE IS WAITING
            </span>
            <h2 id="menu-cta-title" className={styles.sectionTitle}>
              FEELING HUNGRY? <span>LET'S ROLL.</span>
            </h2>
            <p>
              Explore the menu, choose your favourites, and make it a Mania
              moment.
            </p>
            <Link href="/#menu" className={styles.heroButton}>
              ORDER YOUR FAVOURITE <FiArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div
            className={styles.finalCtaFood}
            onMouseMove={(e) => {
              if (
                window.matchMedia("(hover: hover) and (pointer: fine)").matches
              ) {
                const rect = e.currentTarget.getBoundingClientRect();

                const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
                const y =
                  (e.clientY - rect.top - rect.height / 2) / rect.height;

                e.currentTarget.style.setProperty("--mouse-x", `${x * 24}px`);
                e.currentTarget.style.setProperty("--mouse-y", `${y * 24}px`);
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.setProperty("--mouse-x", "0px");
              e.currentTarget.style.setProperty("--mouse-y", "0px");
            }}
          >
            <Image
              src="/assets/rolls-mania/menu_page/final-cta-food1.webp"
              alt="Delicious Rolls Mania signature wraps"
              width={1300}
              height={1100}
              unoptimized
              className={styles.finalCtaFoodImage}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
