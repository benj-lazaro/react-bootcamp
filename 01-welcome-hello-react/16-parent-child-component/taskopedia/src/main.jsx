import { createRoot } from "react-dom/client";

// A React component that returns a HTML element <h1>
// eslint-disable-next-line react-refresh/only-export-components
function HomePage() {
  return (
    <div>
      <p>We are super excited to learn React</p>
      <Footer />
    </div>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
function Footer() {
  return (
    <div>
      <p>Made with Love by DotNetMastery</p>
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
