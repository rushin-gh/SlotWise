import ReactDOM from "react-dom/client";

const App = () => {
  return <div id="app">This is app layout</div>;
};

const rootComponent = ReactDOM.createRoot(document.getElementById("root"));
rootComponent.render(<App />);
