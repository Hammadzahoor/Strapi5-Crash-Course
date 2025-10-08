import Image from "next/image";
import { getStrapiMedia } from "@/lib/strapi";

export default function SectionWithImage({ data }) {
  const imageUrl = getStrapiMedia(data?.image?.url);
  return (
    <>
      {/* <section className="py-16">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-3">{data?.heading}</h3>
            <p className="text-gray-600">{data?.text}</p>
          </div>
          {imageUrl && (
            <div className="relative w-full h-64 md:h-80">
              <Image src={imageUrl} alt={data?.heading || "Section image"} fill className="object-cover rounded-lg" />
            </div>
          )}
        </div>
      </section> */}
      <section id="about" className="py-10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-6">{data.heading}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {data.text}
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
                <div className="relative rounded-lg w-full h-64 md:h-80 overflow-hidden">
                  <Image src={imageUrl} alt={data?.heading || "Section image"} fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


