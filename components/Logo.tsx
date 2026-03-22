import { Scissors } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2 group">
      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center blue-glow transition-transform group-hover:scale-110">
        <Scissors className="text-black w-5 h-5" />
      </div>
      <span className="text-xl font-bold tracking-tighter text-gradient">
        LIKE ME
      </span>
    </div>
  );
}
