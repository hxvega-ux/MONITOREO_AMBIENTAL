export interface UserCredentials {
  username: string;
  password: string;
  role: 'admin' | 'operator' | string;
}