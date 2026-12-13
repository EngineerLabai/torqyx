"use client";

import { useState } from "react";
import { Share2, Link, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { useShareableUrl } from "@/hooks/useShareableUrl";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ShareButtonProps {
  toolId: string;
  currentInput: Record<string, unknown>;
  currentResult?: Record<string, unknown>;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
  className?: string;
}

export function ShareButton({
  toolId,
  currentInput,
  currentResult,
  variant = "outline",
  size = "sm",
  className,
}: ShareButtonProps) {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const { shareViaUrl, isSharing } = useShareableUrl({
    toolId,
    currentInput,
    currentResult,
  });
  const { toast } = useToast();
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const handleUrlShare = async () => {
    const result = await shareViaUrl();
    if (result.success) {
      setCopiedUrl(result.url ?? null);
      toast({
        title: isEn ? "Link copied" : "Bağlantı kopyalandı",
        description: isEn
          ? "Calculation link copied to clipboard"
          : "Hesaplama bağlantısı panoya kopyalandı",
      });
      setTimeout(() => setCopiedUrl(null), 2000);
    } else {
      toast({
        title: isEn ? "Error" : "Hata",
        description: result.error,
        variant: "destructive",
      });
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size={size}
          className={className}
          disabled={isSharing}
        >
          {isSharing ? (
            <div className="h-4 w-4 animate-spin rounded-full border-b-2 border-current" />
          ) : copiedUrl ? (
            <Check className="h-4 w-4" />
          ) : (
            <Share2 className="h-4 w-4" />
          )}
          <span className="ml-2">{isEn ? "Share" : "Paylaş"}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem onClick={handleUrlShare} className="cursor-pointer">
          <Link className="mr-2 h-4 w-4" />
          <div className="flex flex-col">
            <span>{isEn ? "Share via URL" : "URL ile paylaş"}</span>
            <span className="text-xs text-muted-foreground">
              {isEn ? "Anonymous link" : "Anonim bağlantı"}
            </span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
