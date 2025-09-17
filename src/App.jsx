import { useState } from "react";
import { Route, Routes } from "react-router";

import CartPage from "./pages/CartPage";
import HomePage from "./pages/HomePage";
import AboutUs from "./pages/AboutUsPage";
import Footer from "./components/Footer";
import CardModulWindow from "./components/CardModulWindow";
import Header from "./components/Header";

function App() {
  const [modulWindowOpen, setModulWindowOpen] = useState(false);
  const [currentCard, setCurrentCard] = useState();

  const openModulWindow = (obj) => {
    setCurrentCard(obj);
    setModulWindowOpen(true);
  };

  return (
    <div className="wrapper">
      {modulWindowOpen && (
        <CardModulWindow
          setModulWindowOpen={setModulWindowOpen}
          {...currentCard}
        />
      )}

      <Header />

      <main className="main">
        <Routes>
          <Route
            path="/"
            element={<HomePage openModulWindow={openModulWindow} />}
          />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/about-us" element={<AboutUs />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
