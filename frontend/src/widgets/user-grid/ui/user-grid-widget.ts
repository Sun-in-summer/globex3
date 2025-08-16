import type { User } from "../../../entities/user/model/types";
import {
  createUserCard,
  UserCardDestroyer,
} from "../../../entities/user/ui/user-card";
import { UserGridWidget, UserGridWidgetProps, UserGridWidgetState } from './types';

export const createUserGridWidget = (
  props: UserGridWidgetProps
): UserGridWidget => {
  let currentState: UserGridWidgetState = {
    users: props.users,
    loading: props.loading,
    error: props.error,
  };

  let userCards: [HTMLElement, UserCardDestroyer][] = [];

  const container = document.createElement("div");
  container.className = "user-grid-widget";
  container.innerHTML = `
    <div id="loadingSpinner" class="loading-spinner" style="display: none;">Загрузка...</div>
    <div id="noResults" class="no-results" style="display: none;">Пользователи не найдены</div>
    <div id="errorMessage" class="error-message" style="display: none;"></div>
    <div id="userGrid" class="user-grid"></div>
  `;

  const updateContent = () => {
    const loadingSpinner = container.querySelector(
      "#loadingSpinner"
    ) as HTMLElement;
    const noResults = container.querySelector("#noResults") as HTMLElement;
    const errorMessage = container.querySelector(
      "#errorMessage"
    ) as HTMLElement;
    const userGrid = container.querySelector("#userGrid") as HTMLElement;

    loadingSpinner.style.display = currentState.loading ? "block" : "none";
    userGrid.style.display = currentState.loading ? "none" : "grid";
    if (currentState.error) {
      errorMessage.textContent = currentState.error;
      errorMessage.style.display = "block";
      noResults.style.display = "none";
    } else {
      errorMessage.style.display = "none";
      noResults.style.display =
        currentState.users.length === 0 ? "block" : "none";
    }

    // Очистить предыдущие карточки
    userCards.forEach(([, destroyer]) => destroyer());
    userCards = [];
    userGrid.innerHTML = "";

    if (currentState.users.length > 0) {
      currentState.users.forEach((user) => {
        const userCard = createUserCard({
          user,
          onClick: props.onUserClick,
        });
        userCards.push(userCard);
        userGrid.appendChild(userCard[0]);
      });
    }
  };

  const updateState = (newState: Partial<UserGridWidgetState>) => {
    currentState = { ...currentState, ...newState };
    updateContent();
  };

  const destroy = () => {
    userCards.forEach(([, destroyer]) => destroyer());
    container.remove();
  };

  updateContent();
  return [container, updateState, destroy];
};
