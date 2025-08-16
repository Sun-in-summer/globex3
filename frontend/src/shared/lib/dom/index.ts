export const getElementById = (id: string): HTMLElement | null =>
  document.getElementById(id);

export const querySelector =
  <T extends HTMLElement = HTMLElement>(selector: string) =>
  (parent?: HTMLElement): T | null =>
    (parent || document).querySelector<T>(selector);

export const createElement =
  <K extends keyof HTMLElementTagNameMap>(tagName: K) =>
  (options?: {
    className?: string;
    id?: string;
    textContent?: string;
    innerHTML?: string;
    attributes?: Record<string, string>;
  }): HTMLElementTagNameMap[K] => {
    const element = document.createElement(tagName);
    if (options) {
      if (options.className) element.className = options.className;
      if (options.id) element.id = options.id;
      if (options.textContent) element.textContent = options.textContent;
      if (options.innerHTML) element.innerHTML = options.innerHTML;
      if (options.attributes)
        Object.entries(options.attributes).forEach(([k, v]) =>
          element.setAttribute(k, v)
        );
    }
    return element;
  };
