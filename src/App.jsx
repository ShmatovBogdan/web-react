import { useState } from "react";
import Header from "./components/Header";
import Sidenav from "./components/Sidenav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="layout min-h-screen flex flex-col bg-background text-text transition-colors duration-200">
      <Header
        labName="Lab 9"
        isHome={page === "home"}
        isAbout={page === "about"}
        isContacts={page === "contacts"}
        onNavigate={setPage}
      />
      <div className="flex flex-1">
        <Sidenav />
        <main className="main flex-1 min-w-0 p-6 bg-background transition-colors duration-200">
          {page === "home" && <Home />}
          {page === "about" && <About />}
          {page === "contacts" && (
            <h2 className="text-2xl font-bold text-text">Контакти</h2>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}
