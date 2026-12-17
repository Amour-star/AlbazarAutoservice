import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return NextResponse.json({
      configured: false,
      rating: null,
      totalReviews: null,
      reviews: [],
    });
  }

  try {
    const url = new URL(
      "https://maps.googleapis.com/maps/api/place/details/json"
    );
    url.searchParams.set("place_id", placeId);
    url.searchParams.set("fields", "rating,user_ratings_total,reviews");
    url.searchParams.set("language", "nl");
    url.searchParams.set("key", apiKey);

    const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
    if (!res.ok) {
      return NextResponse.json({
        configured: true,
        rating: null,
        totalReviews: null,
        reviews: [],
      });
    }

    const data = await res.json();
    const result = data?.result;
    const reviews = Array.isArray(result?.reviews)
      ? result.reviews.slice(0, 5).map((r) => ({
          authorName: r.author_name || "Google gebruiker",
          rating: Number(r.rating) || 5,
          relativeTime: r.relative_time_description || "",
          text: r.text || "",
          authorUrl: r.author_url || "",
        }))
      : [];

    return NextResponse.json({
      configured: true,
      rating: typeof result?.rating === "number" ? result.rating : null,
      totalReviews:
        typeof result?.user_ratings_total === "number"
          ? result.user_ratings_total
          : null,
      reviews,
    });
  } catch (err) {
    console.error("Google Reviews fetch failed:", err);
    return NextResponse.json({
      configured: true,
      rating: null,
      totalReviews: null,
      reviews: [],
    });
  }
}
