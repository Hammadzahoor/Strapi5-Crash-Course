import React from "react";
import { Icon } from "@iconify/react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

function getInitials(name) {
  if (typeof name !== "string" || !name.trim()) return "";
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

function Stars({ rating = 0 }) {
  const max = 5;
  const safeRating = Math.max(0, Math.min(max, Number(rating) || 0));
  return (
    <div className="flex mb-4">
      {Array.from({ length: max }).map((_, i) => (
        <Icon
          key={i}
          icon="lucide:star"
          className={
            "h-5 w-5 " + (i < safeRating ? "text-yellow-500 fill-current" : "text-muted-foreground")
          }
        />
      ))}
    </div>
  );
}

export default function FeaturedReviews({ data }) {
  const reviews = Array.isArray(data?.reviews) ? data.reviews : [];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {reviews.map((review) => (
        <Card key={review?.id ?? review?.documentId}>
          <CardContent className="px-6">
            <Stars rating={review?.rating} />
            <p className="text-muted-foreground mb-6 italic">{review?.description}</p>
            <div className="flex items-center">
              <Avatar className="mr-3">
                <AvatarImage src="https://wqnmyfkavrotpmupbtou.supabase.co/storage/v1/object/public/reweb/blocks/placeholder.png" />
                <AvatarFallback>{getInitials(review?.reviewer)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold">{review?.reviewer}</div>
                <div className="text-sm text-muted-foreground">{review?.reviewerProfession}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}



