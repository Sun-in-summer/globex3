import { App, AppConfig } from './types';
import { createUserListPage } from "../../pages/user-list/ui/user-list-page";


export const createApp = (config: AppConfig): App => {
  return async () => {
    const rootElement = document.getElementById("app") || document.body;

    
    const userListPage = createUserListPage(config.baseUrl);
    await userListPage(rootElement);
  };
};
