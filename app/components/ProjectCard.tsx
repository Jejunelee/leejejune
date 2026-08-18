"use client";

import { useState } from "react";
import { Project } from "@/app/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const {
    id,
    title,
    description,
    type,
    url,
    embedUrl,
    className,
    isLarge,
  } = project;

  const [isLoading, setIsLoading] = useState(true);

  return (
    <article className={`project ${className} ${isLarge ? "large" : ""} reveal`}>
      <div className="project-top">
        <div className="project-number">{String(id).padStart(2, "0")}</div>
        <div className="project-type">{type}</div>
      </div>

      <div className="browser">
        <div className="browser-bar">
          <i></i>
          <i></i>
          <i></i>
          <div className="browser-url text-[10px] text-white/50 ml-2 truncate flex-1">
            {embedUrl.replace(/^https?:\/\//, '')}
          </div>
        </div>
        <div className="browser-content relative">
          {/* Loading state */}
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#1a1a18] z-10">
              <div className="w-8 h-8 border-2 border-[#b8ff3d] border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
          
          {/* Embedded website - scaled to fit exactly */}
          <iframe
            src={embedUrl}
            className="w-full h-full border-0"
            style={{
              transform: 'scale(0.42)',
              transformOrigin: 'top left',
              width: '238%', // 100% / 0.42
              height: '238%',
              pointerEvents: 'none',
            }}
            loading="lazy"
            onLoad={() => setIsLoading(false)}
            title={`${title} preview`}
            sandbox="allow-scripts allow-same-origin allow-forms"
          />
        </div>
      </div>

      <div className="project-meta">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <a
          className="visit"
          href={url}
          target="_blank"
          rel="noopener"
          aria-label={`Visit ${title}`}
        >
          ↗
        </a>
      </div>
    </article>
  );
}