import { createRoot } from "react-dom/client";

// A React component that returns multiple HTML element <h1>
// eslint-disable-next-line react-refresh/only-export-components
function HomePage() {
  return (
    <div>
      <h1>Hello World!</h1>
      <h1>Hello World!</h1>
    </div>
  );
}

// Selects the HTML element w/ an "id" of "root"
const root = createRoot(document.getElementById("root"));

// Render multiple <HomePage /> components in the DOM
root.render(
  <div>
    <HomePage />
    <HomePage />
    <HomePage />
    <HomePage />
  </div>,
);
