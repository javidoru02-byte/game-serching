import "./App.css";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Menu from "../Menu/Menu";

function App() {
  return (
    <div className="app">
      <Header />
      <Menu />

      <Main />
      <Footer />
    </div>
  );
}

export default App;
