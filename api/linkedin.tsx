import { ImageResponse } from "@vercel/og";

export const config = {
  runtime: "edge",
};

export default function handler(req: Request) {
  const { searchParams } = new URL(req.url);

  const name =
    searchParams.get("name") || "Vishwasjeet Kumar Gupta";
  const title =
    searchParams.get("title") ||
    "Final Year CSE | AI • Cybersecurity • Web Dev";
  const linkedin =
    searchParams.get("linkedin") ||
    "linkedin.com/in/vishwasjeet-kumar-gupta-62814018a";

  return new ImageResponse(
    {
      type: "div",
      props: {
        style: {
          fontSize: 36,
          background: "linear-gradient(135deg, #0077B5, #0e76a8)",
          width: "100%",
          height: "100%",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px",
          fontFamily: "Arial, sans-serif",
        },
        children: [
          {
            type: "h1",
            props: {
              style: { fontSize: 60, margin: 0 },
              children: name,
            },
          },
          {
            type: "p",
            props: {
              style: { fontSize: 30, margin: "10px 0" },
              children: title,
            },
          },
          {
            type: "p",
            props: {
              style: { fontSize: 24, opacity: 0.8 },
              children: linkedin,
            },
          },
        ],
      },
    },
    {
      width: 800,
      height: 400,
    }
  );
}
