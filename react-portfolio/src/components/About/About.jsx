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
                        <p>I build responsive, accessible web applications with React, TypeScript and modern CSS. RPS-League, my full-stack league app, is the best example of how I work, from the API to the UI.</p>
                    </div>
                </li>
                <li className={styles.aboutItem}>
                    <img src={getImageUrl("about/serverIcon.png")} alt="Server icon" />
                    <div className={styles.aboutItemText}>
                        <h3>Software Engineer</h3>
                        <p>I studied software engineering at Hive Helsinki, mostly in C and C++, and hold a BSc in Mathematics. I like working close to the logic. My Inventory & Pricing Service, a Go and PostgreSQL API, keeps stock correct when many orders arrive at once, and its concurrency tests prove it.</p>
                    </div>
                </li>
                <li className={styles.aboutItem}>
                    <img src={getImageUrl("about/uiIcon.png")} alt="UI icon" />
                    <div className={styles.aboutItemText}>
                        <h3>UX/UI Designer</h3>
                        <p>I design in Figma, from wireframes to interactive prototypes, using Auto Layout, variables and reusable components. My smartwatch landing page case study shows the full process and my Helsinki jazz app shows how I structure a design system.</p>
                    </div>
                </li>
            </ul>
        </div>
    </section>);
};