import EntityLoading from "@/components/feedback/loading/EntityLoading";
import ErrorState from "@/components/feedback/ErrorState";
import { Entity } from "@/config/entities";

interface Props<TData> {
  entityKey: Entity;
  data: TData | null | undefined;
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
  children: (data: TData) => React.ReactNode;
}

export default function PageStateWrapper<TData>({
  entityKey,
  data,
  isLoading,
  error,
  onRetry,
  children,
}: Props<TData>) {
  if (isLoading && !data) {
    return <EntityLoading entity={entityKey} />;
  }

  if (error && !data) {
    return <ErrorState onRetry={onRetry} />;
  }

  if (!data) {
    return <ErrorState onRetry={onRetry} />;
  }

  return <>{children(data)}</>;
}
