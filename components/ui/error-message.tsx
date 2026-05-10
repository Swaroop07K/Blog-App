import { AlertCircle, FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function ErrorMessage({ title, message }: { title?: string; message?: string }) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
      <div className="flex justify-center mb-4">
        <AlertCircle className="h-10 w-10 text-red-500" />
      </div>
      <h3 className="text-lg font-semibold text-red-900">{title || "Something went wrong"}</h3>
      <p className="mt-2 text-sm text-red-700">{message || "We encountered an error while loading this content."}</p>
    </div>
  );
}

export function EmptyState({ 
  title, 
  description, 
  actionLabel, 
  actionHref 
}: { 
  title: string; 
  description: string; 
  actionLabel?: string; 
  actionHref?: string 
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-neutral-200 p-12 text-center">
      <FileQuestion className="h-12 w-12 text-neutral-300" />
      <h3 className="mt-4 text-lg font-medium text-neutral-900">{title}</h3>
      <p className="mt-2 text-sm text-neutral-500 max-w-xs mx-auto">{description}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="mt-6">
          <Button variant="outline">{actionLabel}</Button>
        </Link>
      )}
    </div>
  );
}
