import { Hero, SectionHeading, SectionWithImage, CardGrid, FeaturedProjects, FeaturedReviews, CtaSection } from "@/components/blocks";

export function blockRenderer(block, index) {
  const uid = block?.__component;
  if (!uid) return null;

  switch (uid) {
    case "blocks.hero":
      return <Hero key={index} data={block} />;
    case "blocks.section-heading":
      return <SectionHeading key={index} data={block} />;
    case "blocks.section-with-image":
      return <SectionWithImage key={index} data={block} />;
    case "blocks.card-grid":
      return <CardGrid key={index} data={block} />;
    case "blocks.featured-projects":
      return <FeaturedProjects key={index} data={block} />;
    case "blocks.featured-reviews":
      return <FeaturedReviews key={index} data={block} />;
    case "blocks.cta-section":
      return <CtaSection key={index} data={block} />;
    default:
      return null;
  }
}


