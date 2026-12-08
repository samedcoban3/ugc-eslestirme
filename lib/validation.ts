import { z } from "zod";
import {
  NICHES,
  PLATFORMS,
  TURNAROUNDS,
  VIDEO_PACKAGES,
  VIDEO_STYLES,
  type Niche,
  type Platform,
  type Turnaround,
  type VideoPackage,
  type VideoStyle,
} from "@/data/creators";
import { normalizeTrPhone } from "@/lib/phone";

const nicheEnum = z.enum(NICHES as [Niche, ...Niche[]]);
const styleEnum = z.enum(VIDEO_STYLES as [VideoStyle, ...VideoStyle[]]);
const platformEnum = z.enum(PLATFORMS as [Platform, ...Platform[]]);
const turnaroundEnum = z.enum(TURNAROUNDS as [Turnaround, ...Turnaround[]]);
const packageEnum = z.enum(
  VIDEO_PACKAGES.map((p) => p.id) as [VideoPackage, ...VideoPackage[]]
);

export const briefSchema = z
  .object({
    productDescription: z.string().trim().min(10).max(1000),
    niche: nicheEnum,
    styles: z.array(styleEnum).min(1),
    platform: platformEnum,
    videoPackage: packageEnum,
    budgetMin: z.number().int().min(0),
    budgetMax: z.number().int().max(100000),
    turnaround: z.union([turnaroundEnum, z.literal("any")]).optional(),
  })
  .refine((b) => b.budgetMax >= b.budgetMin, {
    path: ["budgetMax"],
    message: "Azami bütçe, asgari bütçeden küçük olamaz.",
  });

export const requestSchema = z.object({
  brief: briefSchema,
  brandName: z.string().trim().min(2).max(120),
  contact: z.string().trim().min(5).max(120),
  note: z.string().trim().max(500).optional(),
  chosenCreatorIds: z.array(z.uuid()).max(10),
  consent: z.literal(true),
});

export const creatorApplicationSchema = z.object({
  name: z.string().trim().min(2).max(100),
  handle: z.string().trim().min(2).max(200),
  city: z.string().trim().max(80).optional(),
  whatsapp: z
    .string()
    .refine((v) => normalizeTrPhone(v) !== null, "Geçerli bir cep numarası girin."),
  email: z.email(),
  niches: z.array(nicheEnum).min(1),
  styles: z.array(styleEnum).min(1),
  platforms: z.array(platformEnum).min(1),
  pricePerVideo: z.number().int().min(200).max(50000),
  turnaround: turnaroundEnum,
  sampleVideoUrl: z
    .string()
    .url()
    .refine((v) => /^https?:\/\//i.test(v), "Bağlantı http(s) ile başlamalı."),
  bio: z.string().trim().max(400),
  consent: z.literal(true),
});

export type BriefInput = z.infer<typeof briefSchema>;
export type BrandRequestInput = z.infer<typeof requestSchema>;
export type CreatorApplication = z.infer<typeof creatorApplicationSchema>;
