import { createUserApi } from '~/entities/user';
import { UserSearchWidget, UserSearchWidgetProps } from './types';
import { createSearchUsersService } from '~/features/search-users/model/search-user-service';




export const createUserSearchWidget = (
  props: UserSearchWidgetProps
): UserSearchWidget => {
  const container = document.createElement("div");
  container.className = "search-widget";
  container.innerHTML = `
    <div class="search-container">
      <input type="text" id="searchInput" class="search-input" placeholder="Поиск пользователей..." />
      <button id="searchBtn" class="search-button">Найти</button>
    </div>
  `;
  const fetchUsers = createUserApi(props.baseUrl);
  const searchService = createSearchUsersService(fetchUsers);

  const setupEventListeners = () => {
    const searchInput = container.querySelector(
      "#searchInput"
    ) as HTMLInputElement;
    const searchButton = container.querySelector(
      "#searchBtn"
    ) as HTMLButtonElement;
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        const term = searchInput.value.trim();
        props.onSearch(term);
        searchService.search(term, props.onSearchResult, props.onError);
      });
    }
    if (searchButton) {
      searchButton.addEventListener("click", () => {
        const term = searchInput.value.trim();
        props.onSearch(term);
        searchService.search(term, props.onSearchResult, props.onError);
      });
    }
  };
  setupEventListeners();
  const destroy = () => {
    searchService.destroy();
    container.remove();
  };
  return [container, destroy];
};
