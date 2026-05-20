type BaseLayoutProps = {
  children: React.ReactNode;
};

export default function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <section className="min-h-[calc(100vh-3.5rem)] w-screen">
      {children}
    </section>
  );
}
