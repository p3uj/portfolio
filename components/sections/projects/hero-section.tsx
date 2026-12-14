"use client";

import style from "./hero-section.module.scss";

export default function HeroSection() {
    return (
        <section id="projects-hero" className={style.projects_hero}>
            <h1>
                BUILD TO <br />
                SOLVE. MADE <br />
                TO MATTER. <br />
            </h1>

            <p>
                A showcase of ideas transformed into functional digital solutions. Each project reflects my approach to problem-solving, thoughtful engineering, and building technology with purpose.
            </p>

            <h2>
                —SELECTED PROJECTS
            </h2>
        </section>
    );
}