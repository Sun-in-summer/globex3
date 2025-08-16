import type { User } from "../model/types";

export interface UserCardProps {
  readonly user: User;
  readonly onClick?: (user: User) => void;
}


export type UserCardDestroyer = () => void;
export type UserCardRenderer = (props: UserCardProps) => HTMLElement;
export type UserCard = [HTMLElement, UserCardDestroyer];

export const createUserCard = (props: UserCardProps): UserCard => {
  const card = document.createElement("div");
  card.className = "user-card";
  card.setAttribute("data-id", props.user.id.toString());

  card.innerHTML = `
    <div class="user-name">${props.user.name}</div>
    <div class="user-contact">${props.user.phone}</div>
    <div class="user-contact">${props.user.email}</div>
  `;

  const handleClick = () => {
    props.onClick?.(props.user);
  };

  if (props.onClick) {
    card.addEventListener("click", handleClick);
  }

 
  const destroy: UserCardDestroyer = () => {
    if (props.onClick) {
      card.removeEventListener("click", handleClick);
    }
    card.remove();
  };

  return [card, destroy];
};

export const renderUserCard: UserCardRenderer = (props) => {
  const [element] = createUserCard(props);
  return element;
};

