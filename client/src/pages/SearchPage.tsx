import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import ArtCard from "@/components/ArtCard";
import { Skeleton } from "@/components/ui/skeleton";
import type { Art } from "@shared/schema";

export default function SearchPage() {
  const [location] = useLocation();
  const query = new URLSearchParams(location.split("?")[1]).get("q") || "";

  const { data: arts, isLoading } = useQuery<Art[]>({
    queryKey: [`/api/arts/search?q=${query}`],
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
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">検索結果</h1>
        <p className="text-muted-foreground">
          「{query}」の検索結果: {arts?.length}件
        </p>
      </div>

      {arts?.length === 0 ? (
        <p className="text-center text-muted-foreground py-12">
          検索結果が見つかりませんでした
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {arts?.map((art) => (
            <ArtCard key={art.id} art={art} />
          ))}
        </div>
      )}
    </div>
  );
}
