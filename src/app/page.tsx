import { Calendar } from "@/components/Calendar/Calendar";
import { ErrorBoundary } from "@/components/ErrorBoundary";

export default function Home() {
  return (
    <main>
      <ErrorBoundary>
        <Calendar />
      </ErrorBoundary>
    </main>
  );
}
