'use client';
import Image from "next/image";
import styles from "./page.module.css";
import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Counter from "./components/Counter";




export default function Home() {
  return (
    <div>
      <Header />
      <p>Welcome to Next.js!</p>
      <Footer />
      <Counter intiCount={10} />
      <Counter intiCount={-10} />
    </div>
  );
}
