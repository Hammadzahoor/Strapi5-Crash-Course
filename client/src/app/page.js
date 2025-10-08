import { blockRenderer } from "@/lib/block-renderer";
import { fetchAPI } from "@/lib/strapi";
import { WebDevelopmentLandingPage } from "@/components/webdevelopmentlandingpage";

export default async function Home() {
  let data = null;
  let error = null;
  try {
    data = await fetchAPI("/homepage", { cache: 'no-store' });
  } catch (e) {
    error = e?.message || "Failed to fetch homepage";
  }

  // Support both Strapi response shapes:
  // - v4 style: data.data.attributes.blocks
  // - flattened attributes (as in your response): data.data.blocks
  const blocks =
    data?.data?.attributes?.blocks ||
    data?.data?.blocks ||
    [];
    

  return (
    <>
    <main>
      {error && (
        <div className="p-4 bg-red-50 text-red-700 border border-red-200 m-4 rounded">
          {error}
        </div>
      )}
      {blocks.length === 0 ? (
        <div className="p-4 bg-yellow-50 text-yellow-800 border border-yellow-200 m-4 rounded">
          No blocks found. Ensure your Homepage is published, Public permissions allow read, and the API URL is correct.
          <pre className="mt-2 text-xs whitespace-pre-wrap">{JSON.stringify(data, null, 2)}</pre>
        </div>
      )
      // if want a conditional render then use conditional render otherwise use this
      // ) : (blocks.map((block, index) => blockRenderer(block, index)))
       : (() => {
        const isHeading = (b, text) =>
          b?.__component === "blocks.section-heading" &&
          (b?.heading || b?.title)?.toLowerCase?.() === text.toLowerCase();

        const wrapMuted = (children, key) => (
          <section key={key} className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">{children}</div>
            </div>
          </section>
        );

        const wrapPlain = (children, key) => (
          <section key={key} className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">{children}</div>
            </div>
          </section>
        );

        const rendered = [];
        for (let i = 0; i < blocks.length; i++) {
          const b = blocks[i];

          // Services: heading + card-grid in muted band
          if (isHeading(b, "Our Services") && blocks[i + 1]?.__component === "blocks.card-grid") {
            rendered.push(
              wrapPlain(
                <>
                  <div className="text-center mb-16">{blockRenderer(b, i)}</div>
                  <div className="">
                    {blockRenderer(blocks[i + 1], i + 1)}
                  </div>
                </>,
                b.id ?? i
              )
            );
            i += 1;
            continue;
          }

          // Featured Projects: heading + Featured Projects in muted band
          if (isHeading(b, "Featured Projects") && blocks[i + 1]?.__component === "blocks.featured-projects") {
            rendered.push(
              wrapMuted(
                <>
                  <div className="text-center mb-16">{blockRenderer(b, i)}</div>
                  <div className="">
                    {blockRenderer(blocks[i + 1], i + 1)}
                  </div>
                </>,
                b.id ?? i
              )
            );
            i += 1;
            continue;
          }

          // Featured Reviews: heading + reviews in muted band
          if (isHeading(b, "What Our Clients Say") && blocks[i + 1]?.__component === "blocks.featured-reviews") {
            rendered.push(
              wrapPlain(
                <>
                  <div className="text-center mb-16">{blockRenderer(b, i)}</div>
                  <div className="">
                    {blockRenderer(blocks[i + 1], i + 1)}
                  </div>
                </>,
                b.id ?? i
              )
            );
            i += 1;
            continue;
          }

          // About: heading + section-with-image in muted band
          if (isHeading(b, "About WebCraft") && blocks[i + 1]?.__component === "blocks.section-with-image") {
            rendered.push(
              wrapMuted(
                <>
                  <div className="text-center mb-16">{blockRenderer(b, i)}</div>
                  {blockRenderer(blocks[i + 1], i + 1)}
                </>,
                b.id ?? i
              )
            );
            i += 1;
            continue;
          }

          // Testimonials: heading alone in muted band
          if (isHeading(b, "Testing")) {
            rendered.push(wrapMuted(<div className="text-center mb-16">{blockRenderer(b, i)}</div>, b.id ?? i));
            continue;
          }

          // Default render
          rendered.push(blockRenderer(b, i));
        }

        return rendered;
      })()}
    </main>
    {/* <WebDevelopmentLandingPage /> */}
    </>

  );
}
