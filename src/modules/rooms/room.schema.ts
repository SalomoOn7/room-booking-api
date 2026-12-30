import { z } from "zod";

const timeString = z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Must be in HH:mm format");

const roomFields = z.object({
    name: z.string().trim().min(2).max(100),
    description: z.string().trim().max(1000).optional(),
    capacity: z.number().int().min(1),
    pricePerHour: z.number().int().min(0),
    openTime: timeString.optional(),
    closeTime: timeString.optional(),
    facilities: z.array(z.string().trim().min(1)).optional(),
    isActive: z.boolean().optional(),
});

const timeOrder = (d: { openTime?: string; closeTime?: string }) =>
    !d.openTime || !d.closeTime || d.openTime < d.closeTime;

const timeOrderIssue = {
    message: "closeTime must be later than openTime",
    path: ["closeTime"],
};

export const createRoomSchema = roomFields.refine(timeOrder, timeOrderIssue);

export const updateRoomSchema = roomFields
    .partial()
    .refine(timeOrder, timeOrderIssue)
    .refine((d) => Object.keys(d).length > 0, {
        message: "At least one field is required"
    });

export type CreateRoomInput = z.infer<typeof createRoomSchema>;
export type UpdateRoomInput = z.infer<typeof updateRoomSchema>;
