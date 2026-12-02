import React from 'react';
import skills from "../../data/skills.json";
import { getImageUrl } from "../../utils";
import history from "../../data/history.json";
import styles from "./Experience.module.css";

// The order the skill groups appear in. Each skill in skills.json names its group.
const SKILL_GROUPS = ["Frontend", "Backend & Systems", "Tools & Design"];

export const Experience = () => {
  return (
    <section className={styles.container} id="education">
      <h2 className={styles.title}>Skills &amp; Education</h2>
      <div className={styles.content}>
        <div className={styles.skillGroups}>
          {SKILL_GROUPS.map((group) => {
            const labelId = `skills-${group.toLowerCase().replace(/[^a-z]+/g, "-")}`;
            return (
              <div key={group} className={styles.skillGroup} role="group" aria-labelledby={labelId}>
                <h3 id={labelId} className={styles.skillGroupLabel}>{group}</h3>
                <div className={styles.skills}>
                  {skills.filter((skill) => skill.group === group).map((skill) => (
                    <div key={skill.title} className={styles.skill}>
                      <div className={styles.skillImageContainer}>
                        <img src={getImageUrl(skill.imageSrc)} alt="" />
                      </div>
                      <p>{skill.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <ul className={styles.history}>
              {history.map((historyItem, id) => {const handleClick = () => {window.open(historyItem.intro, "_blank", "noopener,noreferrer");};
              return <li key={id} className={styles.historyItem} onClick={handleClick} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && handleClick()}>
                <img src={getImageUrl(historyItem.imageSrc)} alt={`${historyItem.organisation} Logo`} />
                <div className={styles.historyItemDetails}>
                  <h3>{`${historyItem.role}, ${historyItem.organisation}`}</h3>
                  <p>{`${historyItem.startDate} - ${historyItem.endDate}`}</p>
                  <ul>{historyItem.experiences.map((experience, id) => {
                    return <li key={id}>{experience}</li>;
                  })}</ul>
                </div>
              </li>
            })
          }
        </ul>
      </div>
    </section>
  );
};