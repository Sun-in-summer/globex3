import type { User } from "~/entities/user/model/types";


export interface UserGridWidgetProps {
  readonly users: User[];
  readonly loading: boolean;
  readonly error?: string;
  readonly onUserClick: (user: User) => void;
}

export interface UserGridWidgetState {
  readonly users: User[];
  readonly loading: boolean;
  readonly error?: string;
}

export type UserGridWidget = [
  HTMLElement,
  (newState: Partial<UserGridWidgetState>) => void,
  () => void
];
