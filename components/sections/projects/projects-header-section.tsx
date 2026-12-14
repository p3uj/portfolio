"use client";

import styles from "./projects-header-section.module.scss";
import { PROJECT_TAB, ProjectTab } from "@/types";
import { CountProject } from "@/lib/utils/project";


import { PROJECT_MOCK } from "@/data/mock/project-mock";
import { useState } from "react";

export default function ProjectsHeaderSection() {
    const [activeTab, setActiveTab] = useState<ProjectTab>("all");

    return (
        <section className={styles.projects_header}>
            <ul>
                {PROJECT_TAB.map((tab, index) => (
                    <li
                        key={index}
                        onClick={() => setActiveTab(tab)}
                        className={activeTab === tab ? styles.active : ""}
                    >
                        {tab} <span>({CountProject(tab)})</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
