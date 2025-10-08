"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

// Helper function to determine if URL is external and format it properly
function getLinkProps(href, isExternal) {
  if (!href) return { href: "#" };
  
  // If explicitly marked as external or starts with http/https, treat as external
  const isActuallyExternal = isExternal || /^https?:\/\//i.test(href);
  
  if (isActuallyExternal) {
    // Ensure protocol is present
    const url = /^https?:\/\//i.test(href) ? href : `https://${href}`;
    return {
      href: url,
      target: "_blank",
      rel: "noopener noreferrer"
    };
  }
  
  return { href };
}

export function Banner({ description, link }) {
  if (!description) return null;
  const href = link?.href;
  const label = link?.label || "Learn more";
  const isExternal = !!link?.isExternal;
  const isButtonLink = !!link?.isButtonLink;
  const variant = link?.type === "PRIMARY" ? "default" : "outline";
  const linkProps = getLinkProps(href, isExternal);
  return (
    <div className="w-full text-center text-sm py-2 px-3 bg-yellow-50 text-yellow-800 border-b border-yellow-200">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-3">
        <span>{description}</span>
        {href && (
          isButtonLink ? (
            <Button asChild size="sm" variant={variant}>
              <Link href={href} {...linkProps}>
                {label}
              </Link>
            </Button>
          ) : (
            <Link href={href}
              {...linkProps}
              className="underline underline-offset-4"
            >
              {label}
            </Link>
          )
        )}
      </div>
    </div>
  );
}


