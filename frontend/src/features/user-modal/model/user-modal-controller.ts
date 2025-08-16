import { User } from '~/entities/user';
import { UserModalCloseHandler, UserModalController } from './types';

export const createUserModalController = (
  onClose: UserModalCloseHandler = () => {}
): UserModalController => {
  let modal: HTMLElement | null = null;
  const initModal = (): HTMLElement | null => {
    const el = document.getElementById("userModal");
    if (!el) return null;
    el.querySelector("#modalClose")?.addEventListener("click", close);
    el.addEventListener("click", (e) => {
      if (
        e.target === el ||
        (e.target as HTMLElement).classList.contains("modal-overlay")
      )
        close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    return el;
  };
  const renderContent = (user: User): void => {
    if (!modal) return;
    const modalBody = modal.querySelector("#modalBody");
    if (modalBody)
      modalBody.innerHTML = `
        <h2>${user.name}</h2>
        <p><strong>Телефон:</strong> ${user.phone || "-"}</p>
        <p><strong>Email:</strong> ${user.email || "-"}</p>
      `;
  };
  const open = (user: User): void => {
    modal = modal ?? initModal();
    if (!modal) return;
    renderContent(user);
    modal.style.display = "flex";
  };
  const close = (): void => {
    if (!modal) return;
    modal.style.display = "none";
    onClose();
  };
  const destroy = (): void => {
    close();
    modal = null;
  };
  return { open, close, destroy };
};
