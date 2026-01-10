import { BreakingBadApp } from "./breaking-bad/breakingBadApp";
import { mainElementName, quoteBtnName } from "./constants/global";
import javascriptLogo from "./javascript.svg";
import "./style.css";
import viteLogo from "/vite.svg";

document.querySelector("#app").innerHTML = /* html */ `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1 id="app-title">Breaking Bad</h1>
    <div class="${mainElementName}">
    </div>
    <div class="btn-container">
      <button id="${quoteBtnName}" type="button">Get quote</button>
    </div>
  </div>
`;

BreakingBadApp();
