import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const interviews = [
  { company: "Innovate Inc.", role: "Software Engineer", status: "Offer" },
  { company: "DataDriven Co.", role: "Product Manager", status: "In Progress" },
  { company: "CloudSphere", role: "Data Scientist", status: "Scheduled" },
  { company: "NextGen Solutions", role: "UX Designer", status: "Applied" },
]

const statusStyles: { [key: string]: "default" | "secondary" | "outline" | "destructive" } = {
  "Offer": "default",
  "In Progress": "secondary",
  "Scheduled": "secondary",
  "Applied": "outline",
}

export function PlacementDashboardPreview() {
  return (
    <Card className="shadow-lg border-2 border-slate-200/60">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Your Potential Career Path</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {interviews.map((interview) => (
                <TableRow key={interview.company}>
                  <TableCell className="font-medium">{interview.company}</TableCell>
                  <TableCell>{interview.role}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={statusStyles[interview.status] || "outline"} className="capitalize">
                      {interview.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
