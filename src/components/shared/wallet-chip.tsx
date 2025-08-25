import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function WalletChip() {
  return (
    <Link href="/account" aria-label="View account and wallet details">
      <Badge className="h-8 rounded-full border-primary/50 bg-primary/10 px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary/20">
        PKR 0
      </Badge>
    </Link>
  );
}
