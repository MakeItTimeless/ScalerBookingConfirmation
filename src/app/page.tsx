import { BookingForm } from "@/components/booking-form";
import { PeerPodPreview } from "@/components/peer-pod";
import { PlacementDashboardPreview } from "@/components/placement-dashboard";

export default function Home() {
  return (
    <main className="min-h-screen w-full font-body">
      <div className="container mx-auto px-4 py-8 md:py-16">
        <header className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
            CareerLeap <span style={{color: "hsl(var(--primary))"}}>Consult</span>
          </h1>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Your personalized roadmap to a dream career in tech. Book a free session to get started.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <PlacementDashboardPreview />
            <PeerPodPreview />
          </div>
          <div className="lg:col-span-3">
            <BookingForm />
          </div>
        </div>
      </div>
    </main>
  );
}
