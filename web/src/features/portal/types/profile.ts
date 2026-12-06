import type { components } from "@/features/shared/api/schema";

export type Profile = components["schemas"]["GuestResponse"];
export type IdType = NonNullable<Profile["idType"]>;