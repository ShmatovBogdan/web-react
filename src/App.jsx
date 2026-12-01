import Header from "./components/Header";
import Sidenav from "./components/Sidenav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { useTheme } from "./context/ThemeContext";
import { useEffect } from "react";

export default function App() 
{
    return (
        <div className="layout min-h-screen flex flex-col bg-background text-text transition-colors duration-200">
            <Header labName="Lab 9" />
            <div className="flex flex-1">
                <Sidenav />
                <main className="main flex-1 min-w-0 p-6 bg-background transition-colors duration-200">
                    <Home />
                </main>
            </div>
            <Footer />
        </div>
    );
}