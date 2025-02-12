import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { insertArtSchema, type InsertArt } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import CodeEditor from "@/components/CodeEditor";
import { apiRequest } from "@/lib/queryClient";

export default function CreatePage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const defaultValues: InsertArt = {
    title: "",
    description: "",
    htmlCode: "",
    tags: [],
  };

  const form = useForm<InsertArt>({
    resolver: zodResolver(insertArtSchema),
    defaultValues,
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: InsertArt) => {
      const res = await apiRequest("POST", "/api/arts", data);
      return res.json();
    },
    onSuccess: (data) => {
      toast({
        title: "作品を投稿しました",
        description: "詳細ページに移動します",
      });
      setLocation(`/art/${data.id}`);
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "エラーが発生しました",
        description: "もう一度お試しください",
      });
    },
  });

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">新規作成</h1>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit((data) => mutate(data))}
          className="space-y-6"
        >
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>タイトル</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>説明</FormLabel>
                <FormControl>
                  <Textarea {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="tags"
            render={({ field: { onChange, value } }) => (
              <FormItem>
                <FormLabel>タグ（カンマ区切り）</FormLabel>
                <FormControl>
                  <Input
                    value={value.join(", ")}
                    onChange={(e) =>
                      onChange(
                        e.target.value
                          .split(",")
                          .map((tag) => tag.trim())
                          .filter(Boolean)
                      )
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="htmlCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>HTMLコード</FormLabel>
                <FormControl>
                  <CodeEditor value={field.value} onChange={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? "投稿中..." : "投稿する"}
          </Button>
        </form>
      </Form>
    </div>
  );
}