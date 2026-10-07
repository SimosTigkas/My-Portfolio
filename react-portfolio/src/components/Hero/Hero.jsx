import React from "react";
import { getImageUrl } from "../../utils";
import styles from "./Hero.module.css";
import CV from "../../file/hero/CV.pdf";
import { useRef } from "react";
import { TypeAnimation } from 'react-type-animation';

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
            <h1 className={styles.title}>Hi, I'm Simos!</h1>
            <TypeAnimation sequence={[1510,'I am a frontend engineer and UX/UI designer based in Espoo. I build with React and TypeScript and design in Figma, so I understand both sides of the handoff. Recent work includes a soil health dashboard (React, Chart.js, Cypress), RPS-League, a full-stack rock-paper-scissors app, and a Helsinki jazz event discovery concept.']} wrapper="p" className={styles.description} speed={75} cursor={false}/>
            <a href={CV} className={styles.resumeBtn} download>Download CV</a>
            <a href="#contact" className={styles.contactBtn} ref={btnRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
                Contact me
            </a>
        </div>
        <img src={getImageUrl("hero/heroImage.png")} alt="Hero image of me" className={styles.heroImg}/>
        <div className={styles.topBlur}></div>
        <div className={styles.bottomBlur}></div>
    </section>
};