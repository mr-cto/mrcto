import type { Metadata } from "next";
import BookClient from "./BookClient";

export const metadata: Metadata = {
  title: "Book | Rescue Scoping & Diligence Requests",
  description:
    "Send a repo link or listing URL and get a scoped answer within 48 hours. Rescue scoping requests, Diligence requests, and the Operate waitlist — direct to a named human at t@mrcto.ai.",
};

export default function BookPage() {
  return <BookClient />;
}
