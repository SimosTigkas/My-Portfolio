import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import styles from '../Navbar/Navbar.module.css';
import {AiOutlineHome} from "react-icons/ai";
import { TbUserSquare } from "react-icons/tb";
import { FiBookOpen } from "react-icons/fi";
import { GoProjectSymlink } from "react-icons/go";
import { LuMessageSquareText } from "react-icons/lu";

export const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    useEffect(() => {
        const handleScroll = () => {
        const sections = ["home", "about", "projects", "education", "contact"];
        let current = null;
    
        sections.forEach((id) => {
            const section = document.getElementById(id);
            if (section) {
                const rect = section.getBoundingClientRect();
                if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2)
                    current = id;
            }
        });
        if (window.scrollY < 100)
            current = "home";
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50)
            current = "contact";
        setActiveSection(current);};
        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    const linkProps = (id, label) => ({
        href: `#${id}`,
        className: activeSection === id ? styles.active : "",
        "aria-label": label,
        title: label,
        "aria-current": activeSection === id ? "location" : undefined,
    });
    return (<nav className={styles.navbar} aria-label="Main">
        <div className={styles.menu}>
            <ul className={`${styles.menuItems} ${menuOpen ? styles.menuOpen : ""}`} onClick={() => setMenuOpen(false)}>
                <li>
                    <a {...linkProps("home", "Home")}>
                        <AiOutlineHome size={25} aria-hidden="true"/>
                    </a>
                </li>
                <li>
                    <a {...linkProps("about", "About")}>
                        <TbUserSquare  size={25} aria-hidden="true"/>
                    </a>
                </li>
                <li>
                    <a {...linkProps("projects", "Projects")}>
                        <GoProjectSymlink size={25} aria-hidden="true"/>
                    </a>
                </li>
                <li>
                    <a {...linkProps("education", "Skills and education")}>
                        <FiBookOpen size={25} aria-hidden="true"/>
                    </a>
                </li>
                <li>
                    <a {...linkProps("contact", "Contact")}>
                        <LuMessageSquareText size={25} aria-hidden="true"/>
                    </a>
                </li>
            </ul>
        </div>
    </nav>);
};