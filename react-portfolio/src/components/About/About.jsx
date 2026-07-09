import React from "react";
import { getImageUrl } from "../../utils";
import styles from "./About.module.css";

export const About = () => {
    return (
    <section className={styles.container} id="about">
        <h2 className={styles.title}>About</h2>
        <div className={styles.content}>
            <ul className={styles.aboutItems}>
                <li className={styles.aboutItem}>
                    <img src={getImageUrl("about/cursorIcon.png")} alt="Cursor icon" />
                    <div className={styles.aboutItemText}>
                        <h3>Frontend Engineer</h3>
                        <p>I build responsive, accessible and high-performance web applications using React, JavaScript, TypeScript and modern CSS. My focus is on creating intuitive, scalable interfaces that deliver a seamless experience across all devices.</p>
                    </div>
                </li>
                <li className={styles.aboutItem}>
                    <img src={getImageUrl("about/serverIcon.png")} alt="Server icon" />
                    <div className={styles.aboutItemText}>
                        <h3>Software Engineer</h3>
                        <p>I enjoy solving complex problems and designing maintainable software solutions. I write clean, efficient and scalable code while continuously learning new technologies and best practices to build reliable applications that stand the test of time.</p>
                    </div>
                </li>
                <li className={styles.aboutItem}>
                    <img src={getImageUrl("about/uiIcon.png")} alt="UI icon" />
                    <div className={styles.aboutItemText}>
                        <h3>UX/UI Designer</h3>
                        <p>I design intuitive user interfaces and user-centered experiences that combine functionality with visual clarity. From wireframes and landing pages to reusable design systems, I aim to create designs that are both engaging and easy to use.</p>
                    </div>
                </li>
            </ul>
        </div>
    </section>);
};