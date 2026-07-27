"use client";

import { useEffect, useRef, useState } from "react";
import { storyStages } from "@/src/config/services";

export function RepairStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      setActiveStage(storyStages.length - 1);
      section.style.setProperty("--story-progress", "1");
      return;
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
          Math.floor(progress * storyStages.length),
        );
        section.style.setProperty("--story-progress", progress.toFixed(4));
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

  const built = (stage: number) =>
    activeStage >= stage ? "is-built" : "is-pending";

  return (
    <section className="repair-story" id="cycle" ref={sectionRef}>
      <div className="repair-story__sticky">
        <div className="repair-story__scene" aria-hidden="true">
          <div className="scene-halo" />
          <div className="apartment-model">
            <div className="room-plane room-plane--floor">
              <div className={`finish-layer floor-finish ${built(1)}`} />
              <div className="floor-grid" />
            </div>
            <div className="room-plane room-plane--back">
              <div className={`finish-layer wall-finish ${built(2)}`} />
              <div className="raw-wall-marks" />
              <div className="room-window">
                <span />
                <span />
              </div>
            </div>
            <div className="room-plane room-plane--side">
              <div className={`finish-layer wall-finish ${built(2)}`} />
            </div>

            <div className={`model-piece door-block ${built(3)}`}>
              <div className="door-block__leaf" />
              <div className="door-block__handle" />
            </div>

            <div className={`model-piece plumbing-zone ${built(4)}`}>
              <div className="plumbing-zone__pipes" />
              <div className="plumbing-zone__basin" />
              <div className="plumbing-zone__tap" />
            </div>

            <div className={`model-piece kitchen-block ${built(5)}`}>
              <div className="kitchen-block__upper">
                <span />
                <span />
                <span />
              </div>
              <div className="kitchen-block__counter" />
              <div className="kitchen-block__lower">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className={`model-piece wardrobe-block ${built(6)}`}>
              <span />
              <span />
              <span />
            </div>

            <div className={`model-piece sofa-block ${built(7)}`}>
              <div className="sofa-block__back" />
              <div className="sofa-block__seat" />
              <div className="sofa-block__arm sofa-block__arm--left" />
              <div className="sofa-block__arm sofa-block__arm--right" />
            </div>
            <div className={`model-piece table-block ${built(7)}`} />
            <div className={`model-piece pendant-light ${built(7)}`}>
              <span />
            </div>
          </div>

          <div className="scene-status">
            <span className="scene-status__count">
              {String(activeStage + 1).padStart(2, "0")} /{" "}
              {String(storyStages.length).padStart(2, "0")}
            </span>
            <span className="scene-status__line">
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
            Прокручивайте страницу: пространство меняется вместе с реальной
            последовательностью работ.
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
