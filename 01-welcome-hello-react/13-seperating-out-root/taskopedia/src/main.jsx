import { createRoot } from "react-dom/client";

// A function that returns an HTML element <h1>
function homePage() {
  return <h1>Hello World!</h1>;
}

// Select the HTML element w/ an "id" of "root"
const root = createRoot(document.getElementById("root"));

// Renders the replacement HTML element <h1> on the DOM
root.render(homePage());
