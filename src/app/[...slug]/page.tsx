import { notFound } from "next/navigation";

interface CatchAllPageProps {
  params: {
    slug: string[];
  };
}

export default function CatchAllPage({ params }: CatchAllPageProps) {
  // This will trigger the not-found.tsx page
  notFound();
}
