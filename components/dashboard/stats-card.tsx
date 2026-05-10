import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function StatsCard({ item }: { item: any }) {
  return (
    <Card className="p-6 flex items-center gap-4">
      <div className="h-12 w-12 rounded-lg bg-neutral-50 flex items-center justify-center border border-neutral-100">
        <item.icon className="h-6 w-6 text-neutral-900" />
      </div>
      <div>
        <p className="text-sm font-medium text-neutral-500">{item.name}</p>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold text-neutral-900">{item.value}</p>
          <span className={cn(
            "text-xs font-medium",
            item.changeType === 'increase' ? "text-green-600" : "text-red-600"
          )}>
            {item.change}
          </span>
        </div>
      </div>
    </Card>
  );
}
