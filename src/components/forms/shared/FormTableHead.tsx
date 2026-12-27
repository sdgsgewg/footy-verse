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
    <TableHead className={cn("font-semibold", className)}>
      {label}
      {required && <span className="text-destructive ms-1">*</span>}
    </TableHead>
  );
}
