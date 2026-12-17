import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import projects from "../../data/projects.json";
import { ProjectCard } from './ProjectCard';
import styles from './Projects.module.css';

// Must match the max-width of the phone media query in Projects.module.css.
const PHONE_QUERY = "(max-width: 650px)";

export const Projects = () => {
    const rowRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [targetIndex, setTargetIndex] = useState(null);
    const [isPhone, setIsPhone] = useState(() => window.matchMedia(PHONE_QUERY).matches);

    useEffect(() => {
        const query = window.matchMedia(PHONE_QUERY);
        const handleChange = (e) => setIsPhone(e.matches);
        query.addEventListener("change", handleChange);
        return () => query.removeEventListener("change", handleChange);
    }, []);

    // On phones the cards sit in one horizontal row. The distance between two
    // cards is one card width plus the gap, so dividing the scroll position by
    // that distance tells us which card is in the middle.
    const handleScroll = () => {
        const row = rowRef.current;
        const firstCard = row?.firstElementChild;
        if (!row || !firstCard) return;
        const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
        const step = firstCard.getBoundingClientRect().width + gap;
        const index = Math.min(Math.max(Math.round(row.scrollLeft / step), 0), projects.length - 1);
        setActiveIndex(index);
        setTargetIndex((target) => (target === index ? null : target));
    };

    const showProject = (index) => {
        const row = rowRef.current;
        const card = row?.children[index];
        if (!row || !card) return;
        setTargetIndex(index);
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        // Scroll only the row (not the whole page) so the card ends up centred.
        const rowBox = row.getBoundingClientRect();
        const cardBox = card.getBoundingClientRect();
        const left = row.scrollLeft + (cardBox.left - rowBox.left) - (rowBox.width - cardBox.width) / 2;
        row.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
    };

    const handleManualScroll = () => setTargetIndex(null);

    const currentIndex = targetIndex ?? activeIndex;
    const isFirst = currentIndex === 0;
    const isLast = currentIndex === projects.length - 1;

    const move = (direction) => {
        const next = currentIndex + direction;
        if (next >= 0 && next < projects.length) showProject(next);
    };

    return (
    <section className={styles.container} id= "projects">
        <h2 className={styles.title}>Projects</h2>
        <div
            className={styles.projects}
            ref={rowRef}
            onScroll={isPhone ? handleScroll : undefined}
            onPointerDown={isPhone ? handleManualScroll : undefined}
            onWheel={isPhone ? handleManualScroll : undefined}
            onKeyDown={isPhone ? handleManualScroll : undefined}
            role={isPhone ? "region" : undefined}
            aria-label={isPhone ? "Projects, swipe sideways for more" : undefined}
            tabIndex={isPhone ? 0 : undefined}
        >
            {
                projects.map((project, id) => {
                    return (
                       <ProjectCard key={id} project={project}/>
                    );
                })
            }
        </div>
        <div className={styles.controls}>
            <button
                type="button"
                className={styles.arrow}
                aria-label="Previous project"
                aria-disabled={isFirst}
                onClick={() => move(-1)}
            >
                <FiChevronLeft aria-hidden="true" />
            </button>
            <div className={styles.dots}>
                {projects.map((project, index) => (
                    <button
                        key={project.title}
                        type="button"
                        className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ""}`}
                        aria-label={`Show project ${index + 1}: ${project.title}`}
                        aria-current={index === activeIndex ? "true" : undefined}
                        onClick={() => showProject(index)}
                    />
                ))}
            </div>
            <button
                type="button"
                className={styles.arrow}
                aria-label="Next project"
                aria-disabled={isLast}
                onClick={() => move(1)}
            >
                <FiChevronRight aria-hidden="true" />
            </button>
        </div>
    </section>);
}
