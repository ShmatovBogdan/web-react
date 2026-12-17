import { Outlet, useLocation } from "react-router";
import Header from "../components/Header.jsx";
import Sidenav from "../components/Sidenav.jsx";
import Footer from "../components/Footer.jsx";

export default function RootLayout() 
{
  const location = useLocation();
  return (
    <div className="layout min-h-screen flex flex-col bg-background text-text transition-colors duration-200">
      <Header labName="Лабораторна робота №12" />
      <div className="flex flex-1">
        <Sidenav />
        <main className="main flex-1 min-w-0 p-6 bg-background transition-colors duration-200">
          <Outlet />
          {location.state?.from === "contact-success" && (
            <p style={{ marginTop: "1rem" }} className="text-green-600">
              Ви щойно надіслали форму зі сторінки "Контакти". Дані збережено.
            </p>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}