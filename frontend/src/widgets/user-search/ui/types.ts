import { User } from '~/entities/user';

export interface UserSearchWidgetProps {
  readonly onSearch: (term: string) => void;
  readonly onSearchResult: (users: User[]) => void;
  readonly onError: (error: Error) => void;
  readonly baseUrl: string;
}
export type UserSearchWidget = [HTMLElement, () => void];
