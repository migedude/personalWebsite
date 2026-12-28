"use client";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import { experiences } from "./experience";
const filters = [
  ["#work", "All"],
  ["#research", "Research"],
  ["#engineering", "Engineering"],
  ["#projects", "Personal Projects"],
] as const;
function subscribe(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}
function getFilter() {
  return filters.find(([hash]) => hash === window.location.hash)?.[1] ?? "All";
}
export default function Work({ children }: { children: React.ReactNode }) {
  const active = useSyncExternalStore(subscribe, getFilter, () => "All");
  const projects = active === "Personal Projects";
  return (
    <>
      <div id="projects" />
      <div id="engineering" />
      <div id="research" />
      <div className="line" id="work">
        <h2>Selected work</h2>
        <div className="filters">
          {filters.map(([hash, label]) => (
            <a
              key={hash}
              href={hash}
              data-filter=""
              aria-current={active === label}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
      {experiences
        .filter((item) => active === "All" || item.category === active)
        .map((item) => (
          <div key={item.title} className="entry">
            <details>
              <summary>
                <span className="brand">
                  <Image
                    src={"/logos/" + item.logo}
                    unoptimized
                    width={122}
                    height={46}
                    alt=""
                  />
                </span>
                <div>
                  <small>{item.organization}</small>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
              </summary>
              <p>{item.details}</p>
            </details>
            {item.symposium && (
              <div className="paper">
                <a href={item.poster} target="_blank" rel="noopener">
                  View research poster (PDF)
                </a>
                <a href={item.symposium} target="_blank" rel="noopener">
                  Fall 2025 Data Discovery Symposium
                </a>
              </div>
            )}
          </div>
        ))}
      {(projects || active === "All") && (
        <div className={projects ? "only" : undefined}>{children}</div>
      )}
    </>
  );
}
