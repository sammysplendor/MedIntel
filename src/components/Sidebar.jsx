import styles from "../styles/components styles/Sidebar.module.css";
import { NavLink } from "react-router-dom";
import {
  ExternalLinkIcon,
  Globe,
  LayoutDashboard,
  Newspaper,
  Syringe,
  TrendingUpDownIcon,
} from "lucide-react";
import { toast } from "sonner";

const Sidebar = ({ isOpen, onNavigate }) => {
  const getLinkClass = ({ isActive }) => {
    return isActive ? styles.activeTab : styles.inactiveTab;
  };

  const handleExit = () => {
    toast.success("You have exited the dashboard");
    onNavigate?.();
  };

  return (
    <nav
      id="main-navigation"
      className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ""}`}
      aria-label="Main navigation"
    >
      <div className={styles.mainTabs}>
        <NavLink
          to="/Dashboard"
          className={getLinkClass}
          onClick={onNavigate}
          end
        >
          <LayoutDashboard className={styles.tabIcon} /> Dashboard
        </NavLink>

        <NavLink
          to="Health_Analytics"
          className={getLinkClass}
          onClick={onNavigate}
        >
          <TrendingUpDownIcon className={styles.tabIcon} /> Health Analytics
        </NavLink>

        <NavLink to="Countries" className={getLinkClass} onClick={onNavigate}>
          <Globe className={styles.tabIcon} /> Countries
        </NavLink>

        <NavLink
          to="Vaccinations"
          className={getLinkClass}
          onClick={onNavigate}
        >
          <Syringe className={styles.tabIcon} /> Vaccinations
        </NavLink>

        <NavLink to="Health_News" className={getLinkClass} onClick={onNavigate}>
          <Newspaper className={styles.tabIcon} /> Health News
        </NavLink>
      </div>

      <div className={styles.footerTabs}>
        <NavLink to="/" className={getLinkClass} onClick={handleExit}>
          <ExternalLinkIcon className={styles.tabIcon} /> Exit
        </NavLink>
      </div>
    </nav>
  );
};

export default Sidebar;
