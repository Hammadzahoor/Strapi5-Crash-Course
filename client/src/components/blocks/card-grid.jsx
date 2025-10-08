import React from 'react'
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { getStrapiMedia } from "@/lib/strapi";

const CardGrid = ({ data }) => {
    return (
        <>
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {(data?.cards ?? []).map((card, index) => (
                        <Card key={card?.id ?? index} className="group hover:shadow-lg transition-all duration-300">
                            <CardContent className="px-6">
                                <div className="text-center">
                                    <div
                                        className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                                        <div className="relative w-8 h-8">
                                            <Image fill src={getStrapiMedia(card?.image?.url)} alt={card?.title || "Card image"}
                                                className="object-cover" />
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold mb-4">{card?.title}</h3>
                                    <p className="text-muted-foreground">
                                        {card?.description}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                    ))}
                </div>
            </div>
        </>
    )
}

export default CardGrid