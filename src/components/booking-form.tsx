
"use client"

import { useFormStatus } from "react-dom"
import { useActionState, useEffect, useRef, useState } from "react"
import { bookSession, type BookingFormState } from "@/app/actions"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Calendar as CalendarIcon, Loader2, Link as LinkIcon, PartyPopper } from "lucide-react"
import { format } from "date-fns"

const careerGoals = ["Software Engineering", "Product Management", "Data Science", "UX/UI Design", "Cybersecurity"];
const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];

const initialState: BookingFormState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6">
      {pending ? <Loader2 className="mr-2 h-6 w-6 animate-spin" /> : "Book My Free Consultation"}
    </Button>
  );
}

export function BookingForm() {
  const [state, formAction] = useActionState(bookSession, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLinkVisible, setIsLinkVisible] = useState(false);
  const [date, setDate] = useState<Date | undefined>();

  useEffect(() => {
    if (state.success) {
      setIsModalOpen(true);
      setIsLinkVisible(false);
      formRef.current?.reset();
      setDate(undefined);
    } else if (state.message && state.errors === undefined) {
      toast({
        variant: "destructive",
        title: "Booking Failed",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <>
      <Card className="shadow-lg border-2 border-slate-200/60 w-full">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Book Your Free Consultation</CardTitle>
          <CardDescription>Take the first step towards your dream career. It's free, forever.</CardDescription>
        </CardHeader>
        <form ref={formRef} action={formAction}>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" placeholder="John Doe" required />
              {state.errors?.name && <p className="text-sm font-medium text-destructive">{state.errors.name[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" name="email" type="email" placeholder="john.doe@example.com" required />
              {state.errors?.email && <p className="text-sm font-medium text-destructive">{state.errors.email[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="careerGoal">Primary Career Goal</Label>
              <Select name="careerGoal">
                <SelectTrigger id="careerGoal">
                  <SelectValue placeholder="Select your goal..." />
                </SelectTrigger>
                <SelectContent>
                  {careerGoals.map(goal => <SelectItem key={goal} value={goal}>{goal}</SelectItem>)}
                </SelectContent>
              </Select>
              {state.errors?.careerGoal && <p className="text-sm font-medium text-destructive">{state.errors.careerGoal[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label>Preferred Consultation Mode</Label>
              <RadioGroup name="consultationMode" className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="zoom" id="zoom" />
                  <Label htmlFor="zoom">Zoom</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="google_meet" id="google_meet" />
                  <Label htmlFor="google_meet">Google Meet</Label>
                </div>
              </RadioGroup>
              {state.errors?.consultationMode && <p className="text-sm font-medium text-destructive">{state.errors.consultationMode[0]}</p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Consultation Date</Label>
                <input type="hidden" name="consultationDate" value={date?.toISOString()} />
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={date} onSelect={setDate} disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))} initialFocus />
                  </PopoverContent>
                </Popover>
                {state.errors?.consultationDate && <p className="text-sm font-medium text-destructive">{state.errors.consultationDate[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="consultationTime">Time Slot</Label>
                <Select name="consultationTime">
                  <SelectTrigger id="consultationTime">
                    <SelectValue placeholder="Select a time..." />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map(time => <SelectItem key={time} value={time}>{time}</SelectItem>)}
                  </SelectContent>
                </Select>
                {state.errors?.consultationTime && <p className="text-sm font-medium text-destructive">{state.errors.consultationTime[0]}</p>}
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full" style={{backgroundColor: "hsl(var(--primary))"}}>
              <PartyPopper className="h-6 w-6" style={{color: "hsl(var(--primary-foreground))"}}/>
            </div>
            <DialogTitle className="text-center text-2xl font-headline pt-4">Booking Confirmed!</DialogTitle>
            <DialogDescription className="text-center text-base">
              {state.data?.confirmationMessage}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <Button
              onClick={() => setIsLinkVisible(true)}
              className="w-full"
              variant="secondary"
              disabled={isLinkVisible}>
              <LinkIcon className="mr-2 h-4 w-4" />
              {isLinkVisible ? "Meeting Link Revealed" : "Reveal Meeting Link"}
            </Button>
            {isLinkVisible && state.data?.meetingLink && (
              <div className="mt-2 text-center p-3 bg-muted rounded-md break-words">
                <a href={state.data.meetingLink} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-primary underline">
                  {state.data.meetingLink}
                </a>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
