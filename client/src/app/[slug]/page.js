import { blockRenderer } from "@/lib/block-renderer";
import { fetchAPI } from "@/lib/strapi";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  try {
    const pages = await fetchAPI("/pages", { cache: 'force-cache' });
    const pageData = pages?.data || [];
    
    return pageData.map((page) => ({
      slug: page.attributes?.slug || page.slug,
    }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

export async function generateMetadata({ params }) {
  try {
    const { slug } = await params;
    const page = await fetchAPI(`/pages?filters[slug][$eq]=${slug}&populate=*`, { 
      cache: 'force-cache' 
    });
    
    const pageData = page?.data?.[0]?.attributes || page?.data?.[0];
    
    if (!pageData) {
      return {
        title: "Page Not Found",
        description: "The requested page could not be found.",
      };
    }

    return {
      title: pageData.title || "Page",
      description: pageData.description || "",
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Page",
      description: "",
    };
  }
}

export default async function DynamicPage({ params }) {
  let data = null;
  let error = null;
  
  try {
    const { slug } = await params;
    data = await fetchAPI(`/pages?filters[slug][$eq]=${slug}`, { 
      cache: 'no-store' 
    });
  } catch (e) {
    error = e?.message || "Failed to fetch page";
  }

  // Check if page exists
  const pageData = data?.data?.[0]?.attributes || data?.data?.[0];
  
  if (!pageData) {
    notFound();
  }

  // Support both Strapi response shapes:
  // - v4 style: data.data.attributes.blocks
  // - flattened attributes (as in your response): data.data.blocks
  const blocks =
    pageData?.blocks ||
    [];

  return (
    <main>
      {error && (
        <div className="p-4 bg-red-50 text-red-700 border border-red-200 m-4 rounded">
          {error}
        </div>
      )}
      
      {/* Page Header */}
      {/* <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-4">{pageData.title}</h1>
        {pageData.description && (
          <p className="text-lg text-muted-foreground mb-8">{pageData.description}</p>
        )}
      </div> */}

      {/* Page Blocks */}
      {blocks.length === 0 ? (
        <div className="p-4 bg-yellow-50 text-yellow-800 border border-yellow-200 m-4 rounded">
          No blocks found for this page. Ensure the page is published and has content blocks.
        </div>
      ) : (
        blocks.map((block, index) => blockRenderer(block, index))
      )}
    </main>
  );
}
