import Phaser from "phaser";
import { GAME_HEIGHT, GAME_WIDTH } from "./config/constants.js";
import { LoadingScene } from "./scenes/LoadingScene.js";
import { TitleScene } from "./scenes/TitleScene.js";
import { MainMenuScene } from "./scenes/MainMenuScene.js";
import { LoadGameScene } from "./scenes/LoadGameScene.js";
import { BattleScene } from "./scenes/BattleScene.js";

const gaidenOnly = import.meta.env.VITE_GAIDEN_ONLY === "true";

const config = {
  type: gaidenOnly ? Phaser.CANVAS : Phaser.AUTO,
  ...(gaidenOnly ? { loader: { maxParallelDownloads: 6 } } : {}),
  parent: "app",
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: "#0f172a",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [TitleScene, MainMenuScene, LoadGameScene, LoadingScene, BattleScene],
};

if (gaidenOnly) {
  const showStartupError = (error) => {
    console.error("Gaiden failed to start", error);
    if (document.querySelector("#game-start-error")) return;
    const panel = document.createElement("div");
    panel.id = "game-start-error";
    panel.setAttribute("role", "alert");
    Object.assign(panel.style, {
      position: "fixed", inset: "0", display: "grid", placeContent: "center",
      padding: "24px", color: "#f7ecd3", background: "#0f172a", textAlign: "center",
    });
    const message = document.createElement("p");
    message.textContent = "The game stopped unexpectedly. Reload to try again.";
    const reload = document.createElement("button");
    reload.textContent = "Reload Gaiden";
    reload.addEventListener("click", () => window.location.reload());
    panel.append(message, reload);
    document.body.append(panel);
  };
  window.addEventListener("error", (event) => showStartupError(event.error || event.message));
  window.addEventListener("unhandledrejection", (event) => showStartupError(event.reason));
}

new Phaser.Game(config);
