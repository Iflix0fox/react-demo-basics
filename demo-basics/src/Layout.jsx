import Header from "./components/Header";
import Footer from "./components/Footer";
import { Outlet } from "react-router";

const Layout = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header />
      <div style={{ flexGrow: 1 }}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
