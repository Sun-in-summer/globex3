import { User } from '~/entities/user/model/types';

export type UserModalCloseHandler = () => void;

export interface UserModalController {
  readonly open: (user: User) => void;
  readonly close: () => void;
  readonly destroy: () => void;
}
