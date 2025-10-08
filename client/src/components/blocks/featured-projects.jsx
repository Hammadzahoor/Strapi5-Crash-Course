import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { getStrapiMedia } from "@/lib/strapi";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";


const FeaturedProjects = ({ data }) => {
    console.log('FeaturedProjects data:', data);
    console.log('Projects:', data?.projects);

    return (
        <>
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {(data?.projects ?? []).map((project, index) => {
                        console.log('Project:', project);
                        console.log('Project image:', project?.image);
                        return (
                            <Card key={project?.id ?? index}
                                className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                                <div className="relative h-48 overflow-hidden">
                                    <Image fill src={getStrapiMedia(project?.image?.url)} alt={project?.title || "project image"}
                                        className="object-cover" />
                                    <div
                                        className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                                <CardContent className="px-6">
                                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                    <p className="text-muted-foreground mb-4">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge variant="secondary">React</Badge>
                                        <Badge variant="secondary">Next.js</Badge>
                                        <Badge variant="secondary">Stripe</Badge>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
                <div className="text-center mt-12">
                    {(() => {
                        const cta = data?.cta || {};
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

                        if (isButton) {
                            if (isExternal) {
                                return (
                                    <Button asChild size="lg" className="" variant={variant}>
                                        <Link href={href} target="_blank" rel="noopener noreferrer">
                                            {cta?.label || cta?.text || "Learn more"}
                                            <Icon icon="lucide:external-link" className="ml-2 h-5 w-5" />
                                        </Link>
                                    </Button>
                                );
                            }
                            return (
                                <Button asChild size="lg" className="" variant={variant}>
                                    <Link href={href}>
                                        {cta?.label || cta?.text || "Learn more"}
                                        <Icon icon="lucide:external-link" className="ml-2 h-5 w-5" />
                                    </Link>
                                </Button>
                            );
                        }

                        if (isExternal) {
                            return (
                                <Link href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 rounded bg-black text-white">
                                    {cta?.label || cta?.text || "Learn more"}
                                    <Icon icon="lucide:external-link" className="ml-2 h-5 w-5" />
                                </Link>
                            );
                        }
                        return (
                            <Link href={href} className="inline-flex items-center px-4 py-2 rounded bg-black text-white">
                                {cta?.label || cta?.text || "Learn more"}
                            </Link>
                        );
                    })()}
                </div>
            </div>
        </>
    );
}

export default FeaturedProjects;