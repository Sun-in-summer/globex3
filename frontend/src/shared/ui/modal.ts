import { Modal, ModalProps } from './types';


export const createModal = (props: ModalProps): Modal => {
  let currentProps = { ...props };
  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.style.display = props.isOpen ? "flex" : "none";
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title">${props.title || ""}</h2>
        <button class="modal-close">&times;</button>
      </div>
      <div class="modal-body"></div>
    </div>
  `;
  const closeButton = modal.querySelector(".modal-close");
  closeButton?.addEventListener("click", currentProps.onClose);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) currentProps.onClose();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && currentProps.isOpen) currentProps.onClose();
  });
  const updateContent = () => {
    const modalBody = modal.querySelector(".modal-body") as HTMLElement;
    if (modalBody && typeof currentProps.children === "string")
      modalBody.innerHTML = currentProps.children;
    else if (modalBody && currentProps.children instanceof HTMLElement) {
      modalBody.innerHTML = "";
      modalBody.appendChild(currentProps.children);
    }
    const modalTitle = modal.querySelector(".modal-title") as HTMLElement;
    if (modalTitle) modalTitle.textContent = currentProps.title || "";
    modal.style.display = currentProps.isOpen ? "flex" : "none";
  };
  const updateProps = (newProps: Partial<ModalProps>) => {
    currentProps = { ...currentProps, ...newProps };
    updateContent();
  };
  const destroy = () => modal.remove();
  updateContent();
  return [modal, updateProps, destroy];
};
