import { Loader2 } from "lucide-react";

export function LoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-[#FFC107]" />
        <p className="text-sm text-gray-600">Carregando...</p>
      </div>
    </div>
  );
}
