export enum UserRole {
  SUPER_ADMIN = "super_admin",
  HR = "hr",
  MANAGER = "manager",
  TEAM_LEAD = "team_lead",
  EMPLOYEE = "employee",
}

export type AuthUser = {
  id: string;
  email: string;
  role: UserRole;
  firstName?: string;
  lastName?: string;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};
