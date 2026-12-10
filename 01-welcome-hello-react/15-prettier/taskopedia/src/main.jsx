import { createRoot } from "react-dom/client";

// A React component that returns a HTML element <h1>
// eslint-disable-next-line react-refresh/only-export-components
function HomePage() {
  return (
    <div>
      <h1>Hello World!</h1>
    </div>
  );
}

// Selects an HTML element w/ an "id" of "root"
const root = createRoot(document.getElementById("root"));

// Render the <HomePage /> components in the DOM
// Replacing the selected HTML element w/ an "id" of "root"
root.render(
  <div>
    <HomePage />
  </div>,
);
