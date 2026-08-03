"use client";

/* eslint-disable @next/next/no-img-element -- controlled 2.5D compositor assets */

import { useEffect, useRef, useState } from "react";
import { storyStages } from "@/src/config/services";
import styles from "./RepairStory.module.css";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function RepairStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsTrackRef = useRef<HTMLOListElement>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const activeStageRef = useRef(0);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const stackedMode = window.matchMedia(
      "(max-width: 900px), (max-height: 700px), (prefers-reduced-motion: reduce)",
    );
    let frame = 0;

    const update = () => {
      if (stackedMode.matches) return;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = section.getBoundingClientRect();
        const travel = Math.max(1, section.offsetHeight - window.innerHeight);
        const progress = clamp(-bounds.top / travel, 0, 1);
        const viewportFocus = window.innerHeight * 0.5;
        let nextStage = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        stepRefs.current.forEach((step, index) => {
          if (!step) return;

          const stepBounds = step.getBoundingClientRect();
          const stepCenter = stepBounds.top + stepBounds.height / 2;
          const distance = Math.abs(stepCenter - viewportFocus);

          if (distance < closestDistance) {
            closestDistance = distance;
            nextStage = index;
          }
        });

        section.style.setProperty("--story-progress", progress.toFixed(4));
        section.style.setProperty(
          "--story-intro-alpha",
          clamp(
            1 - Math.max(0, -bounds.top) / (window.innerHeight * 0.38),
            0,
            1,
          ).toFixed(3),
        );

        if (nextStage !== activeStageRef.current) {
          activeStageRef.current = nextStage;
          setActiveStage(nextStage);
        }
      });
    };

    const resetForMode = () => {
      if (stackedMode.matches) {
        section.style.removeProperty("--story-progress");
        section.style.removeProperty("--story-intro-alpha");
        activeStageRef.current = 0;
        setActiveStage(0);
      } else {
        update();
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    stackedMode.addEventListener("change", resetForMode);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      stackedMode.removeEventListener("change", resetForMode);
    };
  }, []);

  useEffect(() => {
    const track = stepsTrackRef.current;
    if (!track) return;

    const mobileMode = window.matchMedia("(max-width: 900px)");
    let frame = 0;

    const updateMobileStage = () => {
      if (!mobileMode.matches || frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        const center = track.scrollLeft + track.clientWidth / 2;
        let nextStage = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        stepRefs.current.forEach((step, index) => {
          if (!step) return;
          const stepCenter = step.offsetLeft + step.offsetWidth / 2;
          const distance = Math.abs(stepCenter - center);
          if (distance < closestDistance) {
            closestDistance = distance;
            nextStage = index;
          }
        });

        if (nextStage !== activeStageRef.current) {
          activeStageRef.current = nextStage;
          setActiveStage(nextStage);
        }
      });
    };

    track.addEventListener("scroll", updateMobileStage, { passive: true });
    window.addEventListener("resize", updateMobileStage, { passive: true });
    updateMobileStage();

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", updateMobileStage);
      window.removeEventListener("resize", updateMobileStage);
    };
  }, []);

  const moveMobileStory = (direction: -1 | 1) => {
    const track = stepsTrackRef.current;
    if (!track) return;

    const nextStage = clamp(
      activeStageRef.current + direction,
      0,
      storyStages.length - 1,
    );
    const step = stepRefs.current[nextStage];
    if (!step) return;

    track.scrollTo({
      left: Math.max(0, step.offsetLeft - 16),
      behavior: "smooth",
    });
  };

  return (
    <section className={styles.root} id="cycle" ref={sectionRef}>
      <div className={styles.sticky}>
        <div className={styles.intro}>
          <p className="eyebrow eyebrow--dark">
            <span>02</span>
            Полный цикл ремонта
          </p>
          <h2>Квартира собирается шаг за шагом</h2>
          <p>
            Девять понятных этапов — от проверки white box до подключения
            техники и готовности к заезду.
          </p>
        </div>

        <div className={styles.scene} aria-hidden="true">
          <div className={styles.sceneStack}>
            {storyStages.map((stage, index) => (
              <figure
                className={`${styles.stageFigure} ${
                  activeStage === index ? styles.active : ""
                }`}
                data-focus={stage.focus}
                key={stage.number}
              >
                <img
                  alt=""
                  decoding="async"
                  fetchPriority={index < 2 ? "high" : "auto"}
                  loading={index < 2 ? "eager" : "lazy"}
                  src={stage.frame}
                />
                <span className={styles.focusHalo} />
                <figcaption className={styles.sceneCaption}>
                  <span>{stage.visualTitle}</span>
                  <ul>
                    {stage.materials.map((material) => (
                      <li key={material}>{material}</li>
                    ))}
                  </ul>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className={styles.status}>
            <span>
              {String(activeStage + 1).padStart(2, "0")} /{" "}
              {String(storyStages.length).padStart(2, "0")}
            </span>
            <span className={styles.statusLine}>
              <i
                style={{
                  width: `${((activeStage + 1) / storyStages.length) * 100}%`,
                }}
              />
            </span>
            <span>{storyStages[activeStage].kicker}</span>
          </div>
        </div>
      </div>

      <div className={styles.mobileStoryNav} aria-label="Навигация по этапам">
        <button
          type="button"
          aria-label="Предыдущий этап"
          disabled={activeStage === 0}
          onClick={() => moveMobileStory(-1)}
        >
          ←
        </button>
        <span>
          {String(activeStage + 1).padStart(2, "0")} /{" "}
          {String(storyStages.length).padStart(2, "0")}
        </span>
        <i>
          <b
            style={{
              width: `${((activeStage + 1) / storyStages.length) * 100}%`,
            }}
          />
        </i>
        <button
          type="button"
          aria-label="Следующий этап"
          disabled={activeStage === storyStages.length - 1}
          onClick={() => moveMobileStory(1)}
        >
          →
        </button>
      </div>

      <ol className={`${styles.steps} wrap`} ref={stepsTrackRef}>
        {storyStages.map((stage, index) => (
          <li
            className={`${styles.step} ${
              activeStage === index ? styles.stepActive : ""
            }`}
            id={`cycle-${stage.number}`}
            key={stage.number}
            ref={(node) => {
              stepRefs.current[index] = node;
            }}
          >
            <div className={styles.mobileMedia} data-focus={stage.focus}>
              <img
                alt={`Визуальная схема этапа: ${stage.title}`}
                decoding="async"
                loading="lazy"
                src={stage.frame}
              />
              <span>{stage.visualTitle}</span>
            </div>
            <span className={styles.stepNumber}>{stage.number}</span>
            <div className={styles.stepCopy}>
              <p>{stage.kicker}</p>
              <h3>{stage.title}</h3>
              <span>{stage.text}</span>
              <ul>
                {stage.materials.map((material) => (
                  <li key={material}>{material}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <p className={styles.disclaimer}>
        Визуальная схема процесса. Не является фотографией выполненного объекта
        TRINOVA.
      </p>
    </section>
  );
}
