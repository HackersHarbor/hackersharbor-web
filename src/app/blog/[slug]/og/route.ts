import { createElement as h } from "react";
import { ImageResponse } from "next/og";
import { createSupabaseServerClient } from "@/lib/navigator/supabase-server";

export const runtime = "edge";

interface RouteContext {
  params: Promise<{
    slug: string;
  }>;
}

export async function GET(
  _request: Request,
  { params }: RouteContext,
) {
  try {
    const { slug } = await params;
    const supabase = await createSupabaseServerClient();

    const { data: article, error } = await supabase
      .from("journal_articles")
      .select("id, title, excerpt")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !article) {
      return new Response("Article not found", {
        status: 404,
      });
    }

    const { data: articleCategories } = await supabase
      .from("journal_article_categories")
      .select("category_id")
      .eq("article_id", article.id);

    let categoryName = "HACKERSHARBOR JOURNAL";

    const categoryIds =
      articleCategories?.map((item) => item.category_id) ?? [];

    if (categoryIds.length > 0) {
      const { data: categories } = await supabase
        .from("journal_categories")
        .select("name")
        .in("id", categoryIds)
        .limit(1);

      if (categories?.[0]?.name) {
        categoryName = categories[0].name.toUpperCase();
      }
    }

    const element = h(
      "div",
      {
        style: {
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          background:
            "linear-gradient(135deg, #07150D 0%, #102B1A 55%, #174329 100%)",
          color: "#F4FFF6",
          fontFamily: "Arial, sans-serif",
          position: "relative",
          overflow: "hidden",
        },
      },

      // Decorative background circles
      h("div", {
        style: {
          position: "absolute",
          width: "560px",
          height: "560px",
          borderRadius: "50%",
          border: "1px solid rgba(134, 239, 172, 0.16)",
          right: "-120px",
          top: "-190px",
          display: "flex",
        },
      }),

      h("div", {
        style: {
          position: "absolute",
          width: "390px",
          height: "390px",
          borderRadius: "50%",
          border: "1px solid rgba(134, 239, 172, 0.12)",
          right: "-35px",
          top: "-105px",
          display: "flex",
        },
      }),

      // Header
      h(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "14px",
            zIndex: 1,
          },
        },

        h("div", {
          style: {
            width: "12px",
            height: "42px",
            borderRadius: "8px",
            background: "#4ADE80",
            display: "flex",
          },
        }),

        h(
          "span",
          {
            style: {
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "3px",
            },
          },
          "HACKERSHARBOR",
        ),

        h(
          "span",
          {
            style: {
              color: "#86EFAC",
              fontSize: "18px",
              letterSpacing: "2px",
              marginLeft: "8px",
            },
          },
          "JOURNAL",
        ),
      ),

      // Article content
      h(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "1000px",
            zIndex: 1,
          },
        },

        h(
          "div",
          {
            style: {
              display: "flex",
              alignSelf: "flex-start",
              padding: "10px 18px",
              border: "1px solid rgba(134, 239, 172, 0.4)",
              borderRadius: "6px",
              color: "#86EFAC",
              fontSize: "17px",
              fontWeight: 600,
              letterSpacing: "2px",
            },
          },
          categoryName,
        ),

        h(
          "div",
          {
            style: {
              fontSize: article.title.length > 75 ? "48px" : "60px",
              lineHeight: 1.15,
              fontWeight: 700,
              letterSpacing: "-1.5px",
              color: "#FFFFFF",
              display: "flex",
            },
          },
          article.title,
        ),

        article.excerpt
          ? h(
              "div",
              {
                style: {
                  fontSize: "23px",
                  lineHeight: 1.5,
                  color: "#C5D9CA",
                  maxWidth: "900px",
                  display: "flex",
                },
              },
              article.excerpt.length > 150
                ? `${article.excerpt.slice(0, 147)}...`
                : article.excerpt,
            )
          : null,
      ),

      // Footer
      h(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(187, 247, 208, 0.2)",
            paddingTop: "22px",
            color: "#A7C4AE",
            fontSize: "17px",
            letterSpacing: "1px",
            zIndex: 1,
          },
        },

        h("span", null, "THINK · BUILD · EXPLORE"),
        h("span", null, "HACKERSHARBOR.COM"),
      ),
    );

    return new ImageResponse(element, {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    });
  } catch (error) {
    console.error("Open Graph image generation failed:", error);

    return new Response("Unable to generate article image", {
      status: 500,
    });
  }
}
