import { createRoot } from "react-dom/client";

// eslint-disable-next-line react-refresh/only-export-components
function HomePage() {
  return (
    <div>
      <Header />
      <p>We are super excited to learn React</p>
      <Footer />
    </div>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
function Header() {
  return (
    <div>
      <h1>Welcome to the React Course!</h1>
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

const root = createRoot(document.getElementById("root"));

// Renders the component <HomePage />
// Effectively replaces the HTML element <div> w/ an "id" of "root"
root.render(
  <div>
    <HomePage />
  </div>,
);
