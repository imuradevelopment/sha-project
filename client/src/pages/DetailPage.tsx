import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Art } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  Maximize2,
  Copy,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";
import Prism from "prismjs";
import { useEffect } from "react";

export default function DetailPage({ params }: { params: { id: string } }) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const { data: art, isLoading } = useQuery<Art>({
    queryKey: [`/api/arts/${params.id}`],
  });

  useEffect(() => {
    if (art) {
      Prism.highlightAll();
    }
  }, [art]);

  const handleCopy = () => {
    if (art) {
      navigator.clipboard.writeText(art.htmlCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "コピーしました",
        description: "クリップボードにコードをコピーしました",
      });
    }
  };

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  if (isLoading || !art) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-[400px]" />
        <Skeleton className="h-4 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold mb-4">{art.title}</h1>
          <div className="flex gap-2 flex-wrap">
            {art.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => window.open(`https://facebook.com/sharer/sharer.php?u=${shareUrl}`)}
          >
            <Facebook className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => window.open(`https://twitter.com/intent/tweet?url=${shareUrl}`)}
          >
            <Twitter className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`)}
          >
            <Linkedin className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <p className="text-muted-foreground">{art.description}</p>

      <div className="relative">
        <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden">
          <iframe
            srcDoc={art.htmlCode}
            className="w-full h-full border-0"
            sandbox="allow-scripts"
            title={art.title}
          />
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="absolute top-4 right-4"
            >
              <Maximize2 className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-6xl h-[90vh]">
            <iframe
              srcDoc={art.htmlCode}
              className="w-full h-full border-0"
              sandbox="allow-scripts"
              title={art.title}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <pre className="rounded-lg p-4 bg-muted/50 backdrop-blur-sm">
          <code className="language-html">{art.htmlCode}</code>
        </pre>
        <Button
          variant="outline"
          size="sm"
          className="absolute top-2 right-2"
          onClick={handleCopy}
        >
          <Copy className="h-4 w-4 mr-2" />
          {copied ? "コピーしました" : "コピー"}
        </Button>
      </div>
    </div>
  );
}
