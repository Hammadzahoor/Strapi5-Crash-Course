export default function SectionHeading({ data }) {
  return (
    <>
      <section className="">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">{data.heading}</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {data.description}
              </p>
            </div>
          </div>
        </div>
      </section>
      
    </> 
  );
}


