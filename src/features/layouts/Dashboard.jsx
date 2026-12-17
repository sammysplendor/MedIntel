import { Outlet } from "react-router-dom";
import { useState } from "react";
import TopNav from "../../components/TopNav";
import Sidebar from "../../components/Sidebar";

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div>
      <TopNav
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
      />

      {isSidebarOpen && (
        <button
          type="button"
          className="mobileNavBackdrop"
          aria-label="Close navigation menu"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <Sidebar
        isOpen={isSidebarOpen}
        onNavigate={() => setIsSidebarOpen(false)}
      />

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
