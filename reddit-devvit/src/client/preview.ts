import { requestExpandedMode } from "@devvit/web/client";

const playButton = document.querySelector<HTMLButtonElement>("#play-now");
const status = document.querySelector<HTMLParagraphElement>("#play-status");

playButton?.addEventListener("click", (event) => {
  try {
    requestExpandedMode(event, "game", { title: "HOST ZERO" });
  } catch (error) {
    console.error("Could not open HOST ZERO in expanded mode.", error);
    if (status) {
      status.textContent = "Reddit could not open the simulation. Tap PLAY NOW to retry.";
    }
  }
});
