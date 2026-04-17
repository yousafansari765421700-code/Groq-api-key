import { API_KEY } from "./env.js";
import { getPrompt } from "./prompt.js";
import groq from "groq-js";
const helpButton = document.querySelector("#help");
const helpBody = document.querySelector("#help-body");
const groq = new Groq({ApiKey: API_KEY, dangerouslyallowBrowser: true});

helpButton.addEventListener("click", async () => {
  helpBody.textContent = "loading...";
  //
  try {
    const response = await groq.chat.completions .create({
      model: "llama-3.3-70b-versatile",
      messages: [{role: "user", content: getPrompt()}],
      max_tokens: 1024,
    });
  } catch (error) {
    console.error("Error fetching help:", error);
    console.error("Error details:", error.response);
    helpBody.textContent = "Error: " + (error.message || "Couldn't load help.");

  }
});
