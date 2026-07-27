"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { storyStages } from "@/src/config/services";

const RepairScene3D = lazy(() =>
  import("./RepairScene3D").then((module) => ({
    default: module.RepairScene3D,
  })),
);

export function RepairStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSceneReady(true);
        observer.disconnect();
      },
      { rootMargin: "80% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      section.style.setProperty("--story-progress", "1");
      section.style.setProperty("--story-intro-alpha", "0");
      const reducedFrame = requestAnimationFrame(() => {
        setActiveStage(storyStages.length - 1);
      });
      return () => cancelAnimationFrame(reducedFrame);
    }

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = section.getBoundingClientRect();
        const travel = Math.max(1, section.offsetHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, -bounds.top / travel));
        const stage = Math.min(
          storyStages.length - 1,
          Math.round(progress * storyStages.length),
        );
        section.style.setProperty("--story-progress", progress.toFixed(4));
        section.style.setProperty(
          "--story-intro-alpha",
          Math.max(0, 1 - progress * 12).toFixed(3),
        );
        setActiveStage((current) => (current === stage ? current : stage));
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className="repair-story" id="cycle" ref={sectionRef}>
      <div className="repair-story__sticky">
        <div className="repair-story__scene">
          <div className="scene-halo" aria-hidden="true" />
          <Suspense
            fallback={
              <div
                className="repair-scene-canvas is-fallback"
                aria-hidden="true"
              >
                <div className="repair-scene-canvas__fallback">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            }
          >
            {sceneReady ? (
              <RepairScene3D activeStage={activeStage} />
            ) : (
              <div
                className="repair-scene-canvas is-fallback"
                aria-hidden="true"
              >
                <div className="repair-scene-canvas__fallback">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </Suspense>
          <div className="scene-status" aria-live="polite">
            <span className="scene-status__count">
              {String(activeStage + 1).padStart(2, "0")} /{" "}
              {String(storyStages.length).padStart(2, "0")}
            </span>
            <span className="scene-status__line" aria-hidden="true">
              <i
                style={{
                  width: `${((activeStage + 1) / storyStages.length) * 100}%`,
                }}
              />
            </span>
            <span>{storyStages[activeStage].kicker}</span>
          </div>
        </div>

        <div className="repair-story__intro">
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
      </div>

      <div className="repair-story__steps wrap">
        {storyStages.map((stage, index) => (
          <article
            className={`story-step ${activeStage === index ? "is-active" : ""}`}
            key={stage.number}
            aria-current={activeStage === index ? "step" : undefined}
          >
            <span className="story-step__number">{stage.number}</span>
            <div>
              <p>{stage.kicker}</p>
              <h3>{stage.title}</h3>
              <span>{stage.text}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
