import { useQuery } from "@tanstack/react-query";
import ArtCard from "@/components/ArtCard";
import { Skeleton } from "@/components/ui/skeleton";
import type { Art } from "@shared/schema";

export default function HomePage() {
  const { data: arts, isLoading } = useQuery<Art[]>({
    queryKey: ["/api/arts/top"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="aspect-video w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">人気のアート</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {arts?.map((art) => (
          <ArtCard key={art.id} art={art} />
        ))}
      </div>
    </div>
  );
}
