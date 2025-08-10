import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const peers = [
  {
    name: "Alex Johnson",
    goal: "AI/ML Engineer",
    availability: "Weekends",
    initials: "AJ",
  },
  {
    name: "Samantha Lee",
    goal: "Cybersecurity Analyst",
    availability: "Evenings",
    initials: "SL",
  },
  {
    name: "David Chen",
    goal: "Cloud Solutions Architect",
    availability: "Mon, Wed",
    initials: "DC",
  },
]

export function PeerPodPreview() {
  return (
    <Card className="shadow-lg border-2 border-slate-200/60">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Find Your Peer Pod</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {peers.map((peer) => (
          <div key={peer.name} className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={`https://placehold.co/48x48.png`} alt={peer.name} data-ai-hint="person portrait"/>
              <AvatarFallback>{peer.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-semibold text-base">{peer.name}</p>
              <p className="text-sm text-muted-foreground">{peer.goal}</p>
            </div>
            <Badge variant="outline">{peer.availability}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
