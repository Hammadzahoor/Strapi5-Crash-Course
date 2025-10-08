import { getStrapiMedia } from "@/lib/strapi";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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

export function SiteFooter({ footer }) {
  if (!footer) return null;
  const footerLogoImageUrl = footer?.logo?.image?.url
    ? getStrapiMedia(footer.logo.image.url)
    : null;
  const hasContent =
    (Array.isArray(footer?.navItems) && footer.navItems.length > 0) ||
    footerLogoImageUrl ||
    (Array.isArray(footer?.socialLinks) && footer.socialLinks.length > 0);

  if (!hasContent) return null;

  return (
    <footer className="w-full border-t border-gray-200 mt-12">
      <div className="max-w-6xl mx-auto p-6 grid gap-6 md:gap-4 md:grid-cols-3 items-center">
        <div className="flex items-center gap-2 justify-center md:justify-start text-center md:text-left">
          {footerLogoImageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <>
            <img
              src={footerLogoImageUrl}
              alt={footer?.logo?.image?.alternativeText || "Logo"}
              className="h-8 w-auto"
            />
            <h2 className="text-2xl font-bold">{footer?.logo?.label || "Logo"}</h2>
            </>
          )}
        </div>
        {Array.isArray(footer?.navItems) && footer.navItems.length > 0 && (
          <nav className="flex flex-wrap items-center gap-3 sm:gap-4 justify-center text-md">
            {footer.navItems.map((item, idx) => {
              const linkProps = getLinkProps(item?.href || item?.url, item?.isExternal);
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
                  className="hover:underline text-muted-foreground hover:text-foreground"
                >
                  {item?.label || "Link"}
                </Link>
              );
            })}
          </nav>
        )}
        {Array.isArray(footer?.socialLinks) && footer.socialLinks.length > 0 && (
          <div className="flex items-center justify-center md:justify-end gap-4">
            {footer.socialLinks.map((s, idx) => {
              const linkProps = getLinkProps(s?.href || s?.url, s?.isExternal);
              
              return (
                <Link key={idx} {...linkProps} aria-label={s?.label || "Social link"}>
                  {s?.image?.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={getStrapiMedia(s.image.url)}
                      alt={s?.image?.alternativeText || s?.label || "Social"}
                      className="h-5 w-5"
                    />
                  ) : (
                    <span className="text-sm text-muted-foreground hover:text-foreground">{s?.label || "Link"}</span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </footer>
  );
}


