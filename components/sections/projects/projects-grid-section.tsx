"use client";


import { GetProject } from "@/lib/utils/project";
import styles from "./projects-grid-section.module.scss";
import { PROJECT_MOCK } from "@/data/mock/project-mock";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ArrowUpRight } from "lucide-react";
import { span } from "motion/react-client";

export default function ProjectsGridSection() {
    const isMobile = useMediaQuery("(max-width: 639px)");
    const isLaptop = useMediaQuery("(min-width: 1024px)");
    const project = GetProject(1);
    console.log("project fetched:", project);

    return (
        <section className={styles.projects_grid}>
            {PROJECT_MOCK.map((project) => (
                <article key={project.id}>
                    <picture>
                        <img
                            src="/images/projects/biztrend-forecast/biztrend-forecast-landing-page.svg"
                            srcSet="
                        /images/projects/biztrend-forecast/biztrend-forecast-landing-page.svg 400w,
                        /images/projects/biztrend-forecast/biztrend-forecast-landing-page.svg 800w,
                        /images/projects/biztrend-forecast/biztrend-forecast-landing-page.svg 1200w,
                        /images/projects/biztrend-forecast/biztrend-forecast-landing-page.svg 1600w
                    "
                            sizes="
                        (max-width: 767px) 100vw,
                        (max-width: 1023px) 80vw,
                        (max-width: 1439px) 761px,
                        761px
                    "
                            alt="Biztrend forecast landing page"
                            width="2000"
                            height="2000"
                            loading="lazy"
                            decoding="async"
                        />
                    </picture>
                    <div className={styles.projects_information}>
                        <span>
                            {project.id < 10 ? `0${project.id}` : project.id}

                            <ArrowUpRight size={16} />
                        </span>

                        <div className={styles.projects_title}>
                            <h1>
                                {project.name}
                            </h1>
                        </div>

                        {!isLaptop && (
                            <p>
                                {project.description}
                            </p>
                        )}



                    </div>
                </article>
            ))}

        </section>
    );
}