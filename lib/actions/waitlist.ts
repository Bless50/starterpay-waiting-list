"use server"

import { createClient } from "@/lib/supabase/server"

interface WaitlistData {
  email: string
  university: string | null
  study_field: string | null
}

export async function joinWaitlist(data: WaitlistData) {
  try {
    const supabase = await createClient()

    // Insert into waitlist table
    const { error } = await supabase.from("waitlist").insert({
      email: data.email.toLowerCase().trim(),
      university: data.university?.trim() || null,
      study_field: data.study_field || null,
    })

    if (error) {
      // Handle duplicate email error
      if (error.code === "23505") {
        return {
          success: false,
          error: "This email is already on our waitlist. Thanks for your interest!",
        }
      }

      console.error("Waitlist signup error:", error)
      return {
        success: false,
        error: "Something went wrong. Please try again.",
      }
    }

    return { success: true }
  } catch (error) {
    console.error("Waitlist signup error:", error)
    return {
      success: false,
      error: "Something went wrong. Please try again.",
    }
  }
}
