// Types only. In Clean Architecture terms: your domain model / DTOs.
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

export interface UsersResponse {
  users: User[];
}
