import { FetchUsersAPI } from '~/entities/user/model/types';
import { SearchErrorHandler, SearchResultHandler, SearchUsersConfig, SearchUsersService } from './types';



export const createSearchUsersService = (
  fetchUsers: FetchUsersAPI,
  config: SearchUsersConfig = { debounceMs: 300 }
): SearchUsersService => {
  // Состояние в замыкании - приватное!
  let debounceTimeoutId: number | null = null;

  const search = (
    term: string,
    onResult: SearchResultHandler,
    onError: SearchErrorHandler
  ): void => {
    if (debounceTimeoutId) {
      clearTimeout(debounceTimeoutId);
    }

    debounceTimeoutId = window.setTimeout(async () => {
      try {
        const users = await fetchUsers(term.trim() || undefined);
        onResult(users);
      } catch (error) {
        onError(error as Error);
      }
    }, config.debounceMs);
  };

  const destroy = (): void => {
    if (debounceTimeoutId) {
      clearTimeout(debounceTimeoutId);
      debounceTimeoutId = null;
    }
  };

  return { search, destroy };
};
