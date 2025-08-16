import { User } from '~/entities/user';

export interface SearchUsersConfig {
  readonly debounceMs: number;
}
export type SearchResultHandler = (users: User[]) => void;
export type SearchErrorHandler = (error: Error) => void;

export interface SearchUsersService {
  readonly search: (
    term: string,
    onResult: SearchResultHandler,
    onError: SearchErrorHandler
  ) => void;
  readonly destroy: () => void;
}
