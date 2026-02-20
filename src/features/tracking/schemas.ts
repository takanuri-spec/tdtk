import { z } from 'zod';

export const PositionSchema = z.object({
    lat: z.number(),
    lng: z.number()
});

export const PathPointSchema = z.object({
    lat: z.number(),
    lng: z.number(),
    time: z.number().optional()
});

export const ActivityLogSchema = z.object({
    id: z.string(),
    timestamp: z.number(),
    distance: z.number(),
    type: z.enum(['gps', 'manual', 'health_connect']),
    activityIds: z.array(z.string()).optional()
});

export const UserDataSchema = z.object({
    totalDistance: z.number().optional(),
    path: z.array(PathPointSchema).optional(),
    isTracking: z.boolean().optional(),
    importedActivityIds: z.array(z.string()).optional(),
    logs: z.array(ActivityLogSchema).optional(),
    lastActive: z.number().optional()
});

export type ActivityLog = z.infer<typeof ActivityLogSchema>;
export type PathPoint = z.infer<typeof PathPointSchema>;
