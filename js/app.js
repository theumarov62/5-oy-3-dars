import getData from "./getData.js";
import { updateUI, updateButtons } from "./update.js";

getData()
  .then((data) => {
    updateUI(data);
    updateButtons(data);
  })
  .catch(console.log);
