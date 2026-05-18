import { NextResponse } from "next/server";

export const revalidate = 300; // cache 5 min on the server

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return NextResponse.json({ reviews: [], error: "not_configured" });
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${placeId}?fields=rating,userRatingCount,reviews&languageCode=en`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) {
      return NextResponse.json({ reviews: [], error: "fetch_failed" }, { status: 502 });
    }

    const data = await res.json();

    const reviews = (data.reviews ?? [])
      .filter((r: GoogleReview) => r.rating === 5)
      .map((r: GoogleReview) => ({
        quote: r.text?.text ?? "",
        name: r.authorAttribution?.displayName ?? "Google Reviewer",
        city: "",
        service: "Google Review",
        rating: r.rating,
      }));

    return NextResponse.json({
      reviews,
      overallRating: data.rating,
      totalReviews: data.userRatingCount,
    });
  } catch {
    return NextResponse.json({ reviews: [], error: "server_error" }, { status: 500 });
  }
}

interface GoogleReview {
  rating: number;
  text?: { text: string };
  authorAttribution?: { displayName: string };
}
