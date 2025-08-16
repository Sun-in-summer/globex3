import { createApp } from "./ui/app";
import "~/app/styles/global.css";

document.addEventListener("DOMContentLoaded", () => {
  const config = { baseUrl: "http://localhost:3000" };
  const app = createApp(config);
  app().catch(console.error);
});
