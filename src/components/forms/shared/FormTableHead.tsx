import { TableHead } from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface FormTableHeadProps {
  label: string;
  required?: boolean;
  className?: string;
}

export default function FormTableHead({
  label,
  required = false,
  className,
}: FormTableHeadProps) {
  return (
    <TableHead className={cn("flex gap-1 font-semibold", className)}>
      {label}
      {required && <span className="text-destructive">*</span>}
    </TableHead>
  );
}
