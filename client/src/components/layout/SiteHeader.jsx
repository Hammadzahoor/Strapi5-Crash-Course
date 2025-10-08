import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader as UISheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { getStrapiMedia } from "@/lib/strapi";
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

export function SiteHeader({ header }) {
  if (!header) return null;
  const logoImageUrl = header?.logo?.image?.url
    ? getStrapiMedia(header.logo.image.url)
    : null;
  return (
    <header className="w-full border-b border-gray-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 p-4">
        <div className="flex items-center gap-2">
          {logoImageUrl && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoImageUrl}
                alt={header?.logo?.image?.alternativeText || header?.logo?.label || "Logo"}
                className="h-8 w-auto"
              />
              <h2 className="text-2xl font-bold">{header?.logo?.label || "Logo"}</h2>
            </>
          )}
        </div>
        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-4">
          {Array.isArray(header?.navItems) && header.navItems.length > 0 && (
            <nav className="flex items-center gap-4 text-md">
              {header.navItems.map((item, idx) => {
                const linkProps = getLinkProps(item?.href, item?.isExternal);
                const variant = item?.type === "PRIMARY" ? "default" : "outline";

                return item?.isButtonLink ? (
                  <Button
                    key={idx}
                    asChild
                    size="sm"
                    variant={variant}
                  >
                    <Link {...linkProps}>
                      {item?.label || "Link"}
                    </Link>
                  </Button>
                ) : (
                  <Link
                    key={idx}
                    {...linkProps}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item?.label || "Link"}
                  </Link>
                );
              })}
            </nav>
          )}
          {header?.cta?.href && (() => {
            const linkProps = getLinkProps(header.cta.href, header?.cta?.isExternal);
            const variant = header?.cta?.type === "PRIMARY" ? "default" : "outline";

            return header?.cta?.isButtonLink ? (
              <Button
                asChild
                className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm"
                variant={variant}
              >
                <Link {...linkProps}>
                  {header.cta.label || "Get started"}
                </Link>
              </Button>
            ) : (
              <Link
                {...linkProps}
                className="hover:underline text-sm"
              >
                {header.cta.label || "Get started"}
              </Link>
            );
          })()}
        </div>

        {/* Mobile/Tablet: Sheet menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <UISheetHeader>
                <SheetTitle><div className="flex items-center gap-2">
                  {logoImageUrl && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logoImageUrl}
                        alt={header?.logo?.image?.alternativeText || header?.logo?.label || "Logo"}
                        className="h-8 w-auto"
                      />
                      <h2 className="text-2xl font-bold">{header?.logo?.label || "Logo"}</h2>
                    </>
                  )}
                </div></SheetTitle>
              </UISheetHeader>
              <div className="mt-6 flex flex-col gap-3">
                {Array.isArray(header?.navItems) && header.navItems.length > 0 && (
                  <nav className="flex flex-col gap-2">
                    {header.navItems.map((item, idx) => {
                      const linkProps = getLinkProps(item?.href, item?.isExternal);
                      const isPrimary = item?.type === "PRIMARY";

                      return item?.isButtonLink ? (
                        <Button
                          key={idx}
                          asChild
                          size="sm"
                          variant={isPrimary ? "default" : "outline"}
                        >
                          <Link {...linkProps}>{item?.label || "Link"}</Link>
                        </Button>
                      ) : (
                        <Link
                          key={idx}
                          {...linkProps}
                          className="py-2 text-foreground/80 hover:text-foreground"
                        >
                          {item?.label || "Link"}
                        </Link>
                      );
                    })}
                  </nav>
                )}
                {header?.cta?.href && (() => {
                  const linkProps = getLinkProps(header.cta.href, header?.cta?.isExternal);
                  const variant = header?.cta?.type === "PRIMARY" ? "default" : "outline";

                  return header?.cta?.isButtonLink ? (
                    <Button asChild className="mt-2" variant={variant}>
                      <Link {...linkProps}>{header.cta.label || "Get started"}</Link>
                    </Button>
                  ) : (
                    <Link {...linkProps} className="mt-2 underline">
                      {header.cta.label || "Get started"}
                    </Link>
                  );
                })()}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}


