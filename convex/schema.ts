import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  predictions: defineTable({
    title: v.string(),
    description: v.string(),
    category: v.string(),
    odds: v.optional(v.number()),
    confidence: v.optional(v.number()),
    status: v.string(), // "open", "closed", "resolved"
  }),
});
