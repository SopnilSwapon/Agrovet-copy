export type Employee = {
  id: number;
  uuid: string;
  branch_ids: number[];
  name: string;
  email: string;
  password?: string;
  mobile: string;
  role_id: number;
  role: string;
  role_name: string;
  permissions: string[];
  picture: string;
  isActive: boolean;
  isVerified: boolean;
  created_at: string;
  updated_at: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  error: boolean;
  message: string;
  employee?: Employee;
  access_token?: string;
  refresh_token?: string;
  data?: {
    employee?: Employee;
    access_token?: string;
    refresh_token?: string;
  };
};

export type ApiError = {
  error?: boolean;
  message: string;
  reason?: string;
  statusCode?: number;
};
