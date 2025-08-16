export interface ModalProps {
  isOpen: boolean;
  title?: string;
  children: HTMLElement | string;
  onClose: () => void;
}
export type Modal = [
  HTMLElement,
  (newProps: Partial<ModalProps>) => void,
  () => void
];
export interface LoadingProps {
  text?: string;
  size?: "small" | "medium" | "large";
}