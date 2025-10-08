"use client";
import Image from "next/image";
import Link from "next/link";
import { getStrapiMedia } from "@/lib/strapi";
import { Button } from "@/components/ui/button";

export default function Hero({ data }) {
  const imageUrl = getStrapiMedia(data?.image?.url);
  const links = Array.isArray(data?.links) ? data.links : [];
  const stats = Array.isArray(data?.stats) ? data.stats : [];

  const renderAction = (link, index) => {
    const href = link?.href || link?.url || "#";
    const isExternal = Boolean(link?.isExternal);
    const isButton = Boolean(link?.isButtonLink);
    // handles "SECONDARY" and "PRIMARY" types, mapping them to "outline" and "default" variants respectively, and falls back to undefined for any other type.
    let variant;
    if (link?.type === "SECONDARY") {
      variant = "outline";
    } else if (link?.type === "PRIMARY") {
      variant = "default";
    } else {
      variant = undefined;
    }

    if (isButton) {
      if (isExternal) {
        return (
          <Button key={index} asChild size="lg" className="text-lg px-8 py-6" variant={variant}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              {link?.label || link?.text || "Learn more"}
            </a>
          </Button>
        );
      }
      return (
        <Button key={index} asChild size="lg" className="text-lg px-8 py-6" variant={variant}>
          <Link href={href}>
            {link?.label || link?.text || "Learn more"}
          </Link>
        </Button>
      );
    }

    if (isExternal) {
      return (
        <a key={index} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 rounded bg-black text-white">
          {link?.label || link?.text || "Learn more"}
        </a>
      );
    }
    return (
      <Link key={index} href={href} className="inline-flex items-center px-4 py-2 rounded bg-black text-white">
        {link?.label || link?.text || "Learn more"}
      </Link>
    );
  };
  return (
    <>
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_70%)]" />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.05),transparent_70%)]" />
        <div className="container relative mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1
              className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              {data?.heading}
            </h1>
            <p
              className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              {data?.text}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">{links.map(renderAction)}</div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{stat?.title}</div>
                  <div className="text-muted-foreground">{stat?.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


