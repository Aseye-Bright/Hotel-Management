// hm:shell-v1
import type { Role } from "@/features/shared/constants/nav";

export type ShellUser = {
  name: string;
  firstName: string;
  email: string;
  role: Role;
};
