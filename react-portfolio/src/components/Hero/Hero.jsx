import React from "react";
import { getImageUrl } from "../../utils";
import styles from "./Hero.module.css";
import CV from "../../file/hero/CV.pdf";
import { useRef } from "react";

export const Hero = () => {
        const btnRef = useRef(null);

    const handleMouseMove = (e) => {
        const btn = btnRef.current;
        if (!btn) return;

        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const RADIUS = 150;
        const MAX_OFFSET = 14;

        if (dist < RADIUS) {
            const strength = (RADIUS - dist) / RADIUS;
            let offsetX = dx * strength * 0.5;
            let offsetY = dy * strength * 0.5;

            const offsetDist = Math.sqrt(offsetX ** 2 + offsetY ** 2);
            if (offsetDist > MAX_OFFSET) {
                const scale = MAX_OFFSET / offsetDist;
                offsetX *= scale;
                offsetY *= scale;
            }

            btn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        } else {
            btn.style.transform = "translate(0px, 0px)";
        }
    };

    const handleMouseLeave = () => {
        if (btnRef.current) {
            btnRef.current.style.transform = "translate(0px, 0px)";
        }
    };
    return <section id="home" className={styles.container}>
        <div className={styles.content}>
            <h1 className={styles.title}>Hi, I'm Simos Tigkas</h1>
            <p className={styles.role}>Full-stack developer · React, TypeScript &amp; Go</p>
            <p className={styles.description}>I build web apps end to end, from concurrency-safe APIs in Go and PostgreSQL to accessible React interfaces. I also design in Figma, so I understand both sides of the handoff. Based in Espoo, Finland.</p>
            <a href={CV} className={styles.resumeBtn} download>Download CV</a>
            <a href="#contact" className={styles.contactBtn} ref={btnRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
                Contact me
            </a>
        </div>
        <img src={getImageUrl("hero/heroImage.png")} alt="Portrait of Simos Tigkas" className={styles.heroImg}/>
        <div className={styles.topBlur}></div>
        <div className={styles.bottomBlur}></div>
    </section>
};