import { User } from '~/entities/user';

export interface UserListPageState {
  users: User[];
  loading: boolean;
  error?: string;
  searchTerm: string;
}

export type UserListPage = (container: HTMLElement) => Promise<void>;
