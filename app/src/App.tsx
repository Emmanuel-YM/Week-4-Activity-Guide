import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/navigation/Navbar";
import HomePage from "./pages/HomePage";
import MutableVsImmutablePage from "./pages/MutableVsImmutablePage";
import UseStatePage from "./pages/UseStatePage";
import UseReducerPage from "./pages/UseReducerPage";
import UseContextPage from "./pages/UseContextPage";
import ShoppingCartPage from "./pages/ShoppingCartPage";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/mutable-vs-immutable"
          element={<MutableVsImmutablePage />}
        />
        <Route path="/use-state" element={<UseStatePage />} />
        <Route path="/use-reducer" element={<UseReducerPage />} />
        <Route path="/use-context" element={<UseContextPage />} />
        <Route path="/shopping-cart" element={<ShoppingCartPage />} />
      </Routes>
    </Router>
  );
}

export default App;
