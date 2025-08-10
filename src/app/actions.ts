
'use server'

import { z } from "zod"

const bookingSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  careerGoal: z.string().min(1, { message: "Please select a career goal." }),
  consultationMode: z.enum(["zoom", "google_meet"], { required_error: "Please select a consultation mode." }),
  consultationDate: z.date({ required_error: "Please select a date." }),
  consultationTime: z.string().min(1, { message: "Please select a time." }),
});

export type BookingFormState = {
  success: boolean;
  message: string;
  data?: {
    meetingLink: string;
    confirmationMessage: string;
  };
  errors?: {
    [key: string]: string[] | undefined;
  };
};

export async function bookSession(prevState: BookingFormState, formData: FormData): Promise<BookingFormState> {
  const rawData = Object.fromEntries(formData.entries());
  const validatedFields = bookingSchema.safeParse({
    ...rawData,
    consultationDate: rawData.consultationDate ? new Date(rawData.consultationDate as string) : undefined
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid data provided.",
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // Simulate network delay and backend processing
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Simulate potential booking failure
  if (validatedFields.data.name.toLowerCase() === "error") {
    return {
      success: false,
      message: "Failed to book the session. The slot might have been taken. Please try again.",
    }
  }
  
  // Simulate successful booking
  const meetingLink = validatedFields.data.consultationMode === 'zoom'
    ? `https://zoom.us/j/${Math.floor(100000000 + Math.random() * 900000000)}`
    : `https://meet.google.com/${Math.random().toString(36).substring(2, 5)}-${Math.random().toString(36).substring(2, 6)}-${Math.random().toString(36).substring(2, 5)}`;

  return {
    success: true,
    message: "Booking successful!",
    data: {
      meetingLink,
      confirmationMessage: "Your consultation is booked successfully! We look forward to guiding you on your career journey.",
    },
  }
}
