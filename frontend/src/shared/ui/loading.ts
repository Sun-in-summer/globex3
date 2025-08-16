import { LoadingProps } from './types';

export const createLoading = (props: LoadingProps = {}): HTMLElement => {
  const loading = document.createElement("div");
  loading.className = `loading-spinner ${props.size || "medium"}`;
  loading.innerHTML = `<div class="spinner"></div><div class="loading-text">${
    props.text || "Загрузка..."
  }</div>`;
  return loading;
};
