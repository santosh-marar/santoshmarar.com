"use client";

import { ArrowRightIcon, LinkIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

const PROJECTS = [
  {
    href: "/projects/enops.dev",
    image: "/enops.png",
    imageAlt: "Enops.dev schema editor",
    liveUrl: "https://enops.dev/",
    name: "Enops.dev",
    period: "Oct 24, 2025 - Present",
    tagline: "Generate, visualize, and export db schemas to Typescript ORM, SQL.",
  },
  {
    href: "/projects/vendora",
    image: "/vendora.png",
    imageAlt: "Vendora homepage",
    liveUrl: "https://vendora-sage.vercel.app/",
    name: "Vendora",
    period: "Jan 21, 2025 - Present",
    tagline: "Scalable multi-vendor eCommerce platform.",
  },
] as const;

const PREVIEW_GAP = 18;
const VIEWPORT_PADDING = 12;

const canUseHoverPreview = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const placePreview = (
  preview: HTMLDivElement,
  clientX: number,
  clientY: number
) => {
  const width = preview.offsetWidth;
  const height = preview.offsetHeight;
  const maxX = window.innerWidth - width - VIEWPORT_PADDING;
  const maxY = window.innerHeight - height - VIEWPORT_PADDING;
  const fitsRight =
    clientX + PREVIEW_GAP + width <= window.innerWidth - VIEWPORT_PADDING;
  const fitsBelow =
    clientY + PREVIEW_GAP + height <= window.innerHeight - VIEWPORT_PADDING;
  const nextX = fitsRight
    ? clientX + PREVIEW_GAP
    : clientX - width - PREVIEW_GAP;
  const nextY = fitsBelow
    ? clientY + PREVIEW_GAP
    : clientY - height - PREVIEW_GAP;

  preview.dataset.side = fitsRight ? "right" : "left";
  preview.style.transform = `translate3d(${clamp(nextX, VIEWPORT_PADDING, Math.max(maxX, VIEWPORT_PADDING))}px, ${clamp(nextY, VIEWPORT_PADDING, Math.max(maxY, VIEWPORT_PADDING))}px, 0)`;
};

const ProjectSection = () => {
  const previewRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [activeProject, setActiveProject] = useState<
    (typeof PROJECTS)[number] | null
  >(null);

  useLayoutEffect(() => {
    const preview = previewRef.current;
    if (!(preview && activeProject)) {
      return;
    }

    placePreview(preview, pointerRef.current.x, pointerRef.current.y);
  }, [activeProject]);

  const showPreview = (
    project: (typeof PROJECTS)[number],
    clientX: number,
    clientY: number
  ) => {
    if (!canUseHoverPreview()) {
      return;
    }

    pointerRef.current = { x: clientX, y: clientY };
    setActiveProject(project);
  };

  const hidePreview = () => {
    setActiveProject(null);
  };

  return (
    <div className="mt-6 font-medium text-muted-foreground">
      <div>
        <h3 className="mb-2 px-2 font-semibold text-lg text-primary">
          Projects I've Built
        </h3>

        <div onMouseLeave={hidePreview}>
          {PROJECTS.map((project, index) => (
            <div key={project.href}>
              {index > 0 ? <hr className="my-1" /> : null}
              <Link
                className={`group flex items-center justify-between rounded-sm px-2 hover:bg-secondary ${
                  index === 0 ? "pb-4" : "pt-1 pb-4"
                }`}
                href={project.href}
                onBlur={hidePreview}
                onFocus={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  showPreview(project, rect.left + 24, rect.bottom);
                }}
                onMouseEnter={(event) => {
                  showPreview(project, event.clientX, event.clientY);
                }}
                onMouseMove={(event) => {
                  const preview = previewRef.current;
                  if (!(preview && canUseHoverPreview())) {
                    return;
                  }

                  pointerRef.current = {
                    x: event.clientX,
                    y: event.clientY,
                  };
                  placePreview(preview, event.clientX, event.clientY);
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="text-base">
                    <div className="flex items-center">
                      <p>{project.name}</p>
                      <span className="pl-2 text-primary text-sm">|</span>

                      {/* Stop propagation so clicking this doesn't also trigger the row Link */}
                      <button
                        className="ml-1 flex cursor-pointer items-center justify-center rounded-md p-2 hover:bg-muted hover:text-foreground dark:hover:bg-muted/50"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          window.open(
                            project.liveUrl,
                            "_blank",
                            "noopener,noreferrer"
                          );
                        }}
                        type="button"
                      >
                        <LinkIcon weight="bold" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <p className="text-sm">{project.period}</p>
                    </div>
                  </div>
                </div>

                <ArrowRightIcon
                  className="-rotate-45 transition-transform duration-300 ease-in-out group-hover:rotate-0"
                  weight="bold"
                />
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-1 px-2">
          Explore more projects on {}
          <a
            className="link"
            href="https://github.com/santosh-marar"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
        </p>
      </div>

      <div className="project-preview-frame" ref={previewRef}>
        <div
          aria-hidden="true"
          className="project-preview"
          data-visible={activeProject ? "true" : "false"}
        >
          {PROJECTS.map((project) => (
            <article
              className="project-preview-page"
              data-active={
                activeProject?.href === project.href ? "true" : "false"
              }
              key={project.href}
            >
              <div className="project-preview-meta">
                <h4 className="project-preview-title">{project.name}</h4>
                <p className="project-preview-tagline">{project.tagline}</p>
              </div>
              <div className="project-preview-shot">
                <Image
                  alt={project.imageAlt}
                  className="project-preview-image"
                  fill
                  sizes="416px"
                  src={project.image}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectSection;
