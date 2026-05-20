export interface User {
  id: number;
  email: string;
  name: string;
  phone?: string;
  isAdmin: boolean;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}
