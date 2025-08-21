import type { Metadata } from "next";
import BookClient from "./BookClient";

export const metadata: Metadata = {
  title: "Book | Paid Strategy Call & Contact",
  description:
    "Book a paid strategy call. Simple contact form, scheduler placeholder, and mailto fallback. Prototype to product.",
};

export default function BookPage() {
  return <BookClient />;
}
