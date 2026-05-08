// lib/types/viva.ts

import { Viva } from "@/lib/vivaService"

export type StudentViva = Viva & {
  status: "NotEnrolled" | "Enrolled" | "Completed"
  score?: number
}