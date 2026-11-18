import { useState, useEffect } from 'react';
import Header from "./components/Header";
import Sidenav from "./components/Sidenav";
import Footer from "./components/Footer";
import Home from "./pages/Home";

export default function App() {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark);
    }, [dark]);

    return (
        <div className="layout min-h-screen flex flex-col bg-background text-text transition-colors duration-200">
            <Header
                isDark={dark}
                onThemeToggle={() => setDark(prev => !prev)}
            />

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