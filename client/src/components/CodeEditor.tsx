import { useState, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Eye, Code } from "lucide-react";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-markup";
import * as prettier from "prettier";
import * as xmlPlugin from "@prettier/plugin-xml";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CodeEditor({ value, onChange }: CodeEditorProps) {
  const [isPreview, setIsPreview] = useState(false);

  useEffect(() => {
    if (!isPreview) {
      Prism.highlightAll();
    }
  }, [value, isPreview]);

  const formatCode = async () => {
    try {
      const formatted = await prettier.format(value, {
        parser: "html",
        plugins: [xmlPlugin],
        printWidth: 80,
        tabWidth: 2,
        useTabs: false,
        htmlWhitespaceSensitivity: "ignore",
      });
      onChange(formatted);
    } catch (error) {
      console.error("フォーマットエラー:", error);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsPreview(!isPreview)}
        >
          {isPreview ? <Code className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
          {isPreview ? "コードを表示" : "プレビュー"}
        </Button>
        {!isPreview && (
          <Button variant="outline" size="sm" onClick={formatCode}>
            フォーマット
          </Button>
        )}
      </div>

      {isPreview ? (
        <Card>
          <CardContent className="p-0">
            <div className="aspect-video w-full bg-white rounded-lg overflow-hidden">
              <iframe
                srcDoc={value}
                className="w-full h-full border-0"
                sandbox="allow-scripts"
                title="プレビュー"
              />
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="relative rounded-lg overflow-hidden">
          <Textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="font-mono min-h-[400px] bg-muted/50 backdrop-blur-sm resize-y"
            placeholder="<html>..."
          />
          <pre className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden p-[13px] m-0">
            <code className="language-html">{value}</code>
          </pre>
        </div>
      )}
    </div>
  );
}