import { Outlet } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Root from "./components/Root";
import LoginPage from "./components/Form/LoginPage";
import AccountPage from "./components/Form/AccountPage";

function App() {
  return (
    <div className="w-full min-h-screen bg-white">
      <div data-theme="light" className="max-w-7xl mx-auto ">
        <Header />
        <Root />
      </div>
    </div>
  );
}

export default App;
