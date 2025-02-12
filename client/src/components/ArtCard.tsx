import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";
import type { Art } from "@shared/schema";
import { Link } from "wouter";

interface ArtCardProps {
  art: Art;
}

export default function ArtCard({ art }: ArtCardProps) {
  return (
    <Link href={`/art/${art.id}`}>
      <Card className="h-full cursor-pointer hover:border-primary transition-colors">
        <CardContent className="p-4">
          <div className="aspect-video w-full mb-4 bg-muted rounded-lg overflow-hidden">
            <iframe
              srcDoc={art.htmlCode}
              className="w-full h-full border-0"
              sandbox="allow-scripts"
              title={art.title}
            />
          </div>
          <h3 className="text-lg font-semibold mb-2">{art.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {art.description}
          </p>
        </CardContent>
        <CardFooter className="px-4 pb-4 pt-0 flex justify-between items-center">
          <div className="flex gap-2 flex-wrap">
            {art.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
          <div className="flex items-center text-muted-foreground">
            <Eye className="h-4 w-4 mr-1" />
            <span className="text-sm">{art.views}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
