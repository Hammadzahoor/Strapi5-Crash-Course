"use client";
import Image from "next/image";
import Link from "next/link";
import { getStrapiMedia } from "@/lib/strapi";
import { Button } from "@/components/ui/button";

function renderCtaButton(cta, index) {
  const href = cta?.href || cta?.url || "#";
  const isExternal = Boolean(cta?.isExternal);
  const isButton = Boolean(cta?.isButtonLink);
  let variant;
  if (cta?.type === "SECONDARY") {
    variant = "outline";
  } else if (cta?.type === "PRIMARY") {
    variant = "default";
  } else {
    variant = undefined;
  }

  if (!isButton) {
    if (isExternal) {
      return (
        <Link key={index} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 rounded bg-black text-white">
          {cta?.label || cta?.text || "Learn more"}
        </Link>
      );
    }
    return (
      <Link key={index} href={href} className="inline-flex items-center px-4 py-2 rounded bg-black text-white">
        {cta?.label || cta?.text || "Learn more"}
      </Link>
    );
  }

  if (isExternal) {
    return (
      <Button key={index} asChild size="lg" className="text-lg px-8 py-6" variant={variant}>
        <Link href={href} target="_blank" rel="noopener noreferrer">
          {cta?.label || cta?.text || "Learn more"}
        </Link>
      </Button>
    );
  }
  return (
    <Button key={index} asChild size="lg" className="text-lg px-8 py-6" variant={variant}>
      <Link href={href}>{cta?.label || cta?.text || "Learn more"}</Link>
    </Button>
  );
}

export default function CtaSection({ data }) {
  const heading = data?.heading;
  const description = data?.description;
  const btnCtas = Array.isArray(data?.BtnCTA) ? data.BtnCTA : [];
  const links = Array.isArray(data?.links) ? data.links : [];

  return (
    <section className="py-20 bg-gradient-to-br from-primary to-primary/80">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {heading ? (
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 text-primary-foreground">{heading}</h2>
          ) : null}
          {description ? (
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">{description}</p>
          ) : null}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {btnCtas.map((cta, i) => renderCtaButton(cta, i))}
          </div>
          {links.length > 0 ? (
            <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 text-primary-foreground/80">
              {links.map((link, i) => {
                const href = link?.href || link?.url || "#";
                const isExternal = Boolean(link?.isExternal);
                const imageUrl = getStrapiMedia(link?.image?.url);
                const content = (
                  <>
                    {imageUrl ? (
                      <Image src={imageUrl} alt={link?.image?.alternativeText || link?.label || ""} width={20} height={20} className="mr-2" />
                    ) : null}
                    <span>{link?.label || link?.text}</span>
                  </>
                );
                if (isExternal) {
                  return (
                    <Link key={i} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center">
                      {content}
                    </Link>
                  );
                }
                return (
                  <Link key={i} href={href} className="flex items-center">
                    {content}
                  </Link>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}


