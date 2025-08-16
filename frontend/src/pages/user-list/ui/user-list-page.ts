import { createUserApi, User } from '~/entities/user';
import { UserListPage, UserListPageState } from './types';
import { createUserModalController } from '~/features/user-modal/model/user-modal-controller';
import { createUserSearchWidget } from '~/widgets/user-search/ui/user-search-widget';
import { createUserGridWidget } from '~/widgets/user-grid/ui/user-grid-widget';




export const createUserListPage = (baseUrl: string): UserListPage => {
  return async (container: HTMLElement) => {
    let currentState: UserListPageState = {
      users: [],
      loading: false,
      error: undefined,
      searchTerm: "",
    };
    const updateState = (upd: Partial<UserListPageState>) =>
      (currentState = { ...currentState, ...upd });

    const fetchUsers = createUserApi(baseUrl);
    let modalController = createUserModalController();

    container.innerHTML = `
      <div class="user-list-page">
        <header class="page-header"><h1>Список пользователей</h1></header>
        <div id="searchWidget" class="search-section"></div>
        <div id="gridWidget" class="grid-section"></div>
      </div>
      <div id="userModal" class="modal-overlay" style="display: none;">
        <div class="modal-content">
          <button id="modalClose" class="modal-close">&times;</button>
          <div id="modalBody" class="modal-body"></div>
        </div>
      </div>
    `;

    const handleUserClick = (user: User) => modalController.open(user);

    // SEARCH WIDGET
    const searchContainer = container.querySelector(
      "#searchWidget"
    ) as HTMLElement;
    let searchWidget: [HTMLElement, () => void] | null = null;
    if (searchContainer) {
      searchWidget = createUserSearchWidget({
        baseUrl,
        onSearch: (term) => updateState({ searchTerm: term }),
        onSearchResult: (users) => {
          updateState({ users, error: undefined });
          gridWidget?.[1]({ users, error: undefined });
        },
        onError: (error) => {
          updateState({ error: error.message, users: [] });
          gridWidget?.[1]({ users: [], error: error.message });
        },
      });
      searchContainer.appendChild(searchWidget[0]);
    }

    // GRID
    const gridContainer = container.querySelector("#gridWidget") as HTMLElement;
    let gridWidget: [HTMLElement, (state: any) => void, () => void] | null =
      null;
    if (gridContainer) {
      gridWidget = createUserGridWidget({
        users: currentState.users,
        loading: currentState.loading,
        error: currentState.error,
        onUserClick: handleUserClick,
      });
      gridContainer.appendChild(gridWidget[0]);
    }

    // INITIAL DATA
    updateState({ loading: true });
    try {
      const users = await fetchUsers();
      updateState({ users, loading: false });
      gridWidget?.[1]({ users, loading: false });
    } catch (err) {
      updateState({ users: [], loading: false, error: (err as Error).message });
      gridWidget?.[1]({
        users: [],
        loading: false,
        error: (err as Error).message,
      });
    }
  };
};
