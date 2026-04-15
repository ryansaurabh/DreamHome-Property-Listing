import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Container className="text-center">
        <h1 className="text-6xl font-extrabold text-primary">404</h1>
        <h2 className="mt-4 text-2xl font-bold text-secondary">
          Property Not Found
        </h2>
        <p className="mt-2 text-muted">
          The property you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/properties">
            <Button>Browse Properties</Button>
          </Link>
          <Link href="/">
            <Button variant="outline">Go Home</Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
