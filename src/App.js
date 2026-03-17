import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import FoodManagement from "./components/FoodManagement";
import FoodContextProvider from "./context/FoodContext"; // 🔥 thêm dòng này

function App() {
  return (
    <FoodContextProvider>   {/* 🔥 bọc ở đây */}
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/store" element={<FoodManagement />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </FoodContextProvider>
  );
}

export default App;