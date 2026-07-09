import React from "react";
import { getImageUrl } from "../../utils";
import styles from "./Hero.module.css";
import CV from "../../file/hero/CV.pdf";

export const Hero = () => {
    return <section id="home" className={styles.container}>
        <div className={styles.content}>
            <h1 className={styles.title}>Hi, I'm Simos!!</h1>
            <p className={styles.description}>Frontend engineer focused on creating responsive, accessible and user-friendly web applications. I combine modern frontend development with thoughtful UX/UI design to build seamless digital experiences.</p>
            <a href={CV} className={styles.resumeBtn} download>Download CV</a>
            <a href="#contact" className={styles.contactBtn}>Contact me</a>
        </div>
        <img src={getImageUrl("hero/heroImage.png")} alt="Hero image of me" className={styles.heroImg}/>
        <div className={styles.topBlur}></div>
        <div className={styles.bottomBlur}></div>
    </section>
};