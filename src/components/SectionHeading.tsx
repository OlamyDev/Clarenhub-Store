import React from "react";
import Link from "next/link";

export function SectionHeading({
  eyebrow,
  title,
  italic,
  description,
  actionLabel,
  actionHref,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  italic?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-5 ${
        align === "center"
          ? "mx-auto max-w-2xl items-center text-center"
          : "sm:flex-row sm:items-start sm:justify-between"
      }`}
    >
      <div className={align === "center" ? "" : "max-w-2xl"}>
        {eyebrow && <p className={`kicker mb-4 ${light ? "text-[#9fb3ad]" : ""}`}>{eyebrow}</p>}
        <h2 className={`heading-md ${light ? "text-white" : ""}`}>
          {title}
          {italic ? ` ${italic}` : ""}
        </h2>
        {description && (
          <p className={`lead mt-5 ${light ? "text-[#c3d2cd]" : ""}`}>{description}</p>
        )}
      </div>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className={`ulink shrink-0 sm:mt-2 ${light ? "text-white" : "text-[var(--ink)]"}`}
        >
          {actionLabel} <span aria-hidden="true">↗</span>
        </Link>
      )}
    </div>
  );
}
