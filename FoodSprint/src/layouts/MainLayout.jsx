import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ChatBot from "../pages/ChatBot";
function MainLayout() {
  return (
    <div className="app-layout">
      <Header />

      <main className="app-content">
        <Outlet />
      </main>
      <ChatBot/>
      <Footer />
    </div>
  );
}

export default MainLayout;