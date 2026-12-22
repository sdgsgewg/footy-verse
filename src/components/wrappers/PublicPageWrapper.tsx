interface Props {
  children: React.ReactNode;
}

export default function PublicPageWrapper({ children }: Props) {
  return (
    <div className="container min-h-screen h-full mx-auto py-8 px-4 space-y-6">
      {children}
    </div>
  );
}
