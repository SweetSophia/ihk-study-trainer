import type { Metadata } from "next";
import Home from "./Home";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://fachinformatiker-lernplattform.vercel.app/",
  },
};

export default function Page() {
  return <Home />;
}
