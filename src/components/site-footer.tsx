import { Cloud } from "lucide-react";

export default function SiteFooter() {
    return (
      <footer className="bg-muted/50">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
                <Cloud className="h-6 w-6 text-primary" />
                <span className="font-semibold">Enterprise Cloudfront</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Enterprise Cloudfront. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    );
  }
  