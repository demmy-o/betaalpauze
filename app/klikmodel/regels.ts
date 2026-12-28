import { z } from "zod"
import { naarCenten } from "../aanvragen/schema"
import { T } from "./teksten"

// De regels voor de invulvelden. Elke foutmelding zegt wat er mis is en wat je kunt doen.

// Bedrag zoals mensen het typen: 248, 248,50 of 1.248,50
const BEDRAG = /^(\d{1,3}(\.\d{3})+|\d+)(,\d{1,2})?$/

export const rekeningRegels = z.object({
  bedrag: z
    .string()
    .trim()
    .min(1, T.rekening.foutBedrag)
    .regex(BEDRAG, T.rekening.foutBedragVorm)
    .refine((b) => naarCenten(b) > 0, T.rekening.foutBedragNul),
  kenmerk: z.string().trim().min(1, T.rekening.foutKenmerk).max(50),
})

export const jijRegels = z.object({
  naam: z.string().trim().min(2, T.jij.foutNaam),
  email: z.string().trim().min(1, T.jij.foutEmail).email(T.jij.foutEmailVorm),
})

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
