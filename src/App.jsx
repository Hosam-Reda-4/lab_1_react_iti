import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>My React App</h1>
      <hr />
      <Home />
      <hr />
      <About />
      <hr />
      <Contact />
    </div>
  );
}

export default App;
