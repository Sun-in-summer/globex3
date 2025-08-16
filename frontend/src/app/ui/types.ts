export interface AppConfig {
  baseUrl: string;
}
export type App = () => Promise<void>;
