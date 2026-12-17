import styles from "../styles/components styles/TopNav.module.css";
import { Link, useNavigate } from "react-router-dom";
import medintelLogo from "../assets/medintel_logo.png";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";

const TopNav = ({ isSidebarOpen, onToggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navigate = useNavigate();

  const handleSuggestedSearch = (suggestion) => {
    setSearchQuery(suggestion);
    setIsSearchOpen(false);

    navigate(`/Search_Result?q=${encodeURIComponent(suggestion)}`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    setIsSearchOpen(false);

    navigate(`/Search_Result?q=${encodeURIComponent(query)}`);
  };

  return (
    <>
      <nav className={styles.topNav}>
        <div className={styles.brandGroup}>
          <button
            type="button"
            className={styles.menuButton}
            onClick={onToggleSidebar}
            aria-label={
              isSidebarOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isSidebarOpen}
            aria-controls="main-navigation"
          >
            {isSidebarOpen ? <X /> : <Menu />}
          </button>

          <Link to="">
            <img src={medintelLogo} alt="MedIntel logo" width={150} />
          </Link>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.searchBar}
            onClick={() => setIsSearchOpen(true)}
            aria-label="Open search"
          >
            <Search className={styles.searchIcon} /> <span>Search</span>
          </button>
        </div>
      </nav>

      <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
        <DialogContent
          className="bg-background sm:max-w-5xl text-text-primary p-4 sm:p-8 border border-border"
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          <form
            onSubmit={handleSearch}
            className="w-full flex items-center gap-2 sm:gap-6 mt-4 border border-border rounded-xl px-2 sm:px-4"
          >
            <Search className={styles.searchIcon} />{" "}
            <input
              type="text"
              className="min-w-0 border border-none px-0"
              placeholder="Search health news, countries, indicators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <Button type="submit" className={"cursor-pointer"}>
              Search
            </Button>
          </form>

          <DialogHeader>
            <DialogTitle className={"text-2xl sm:text-3xl"}>
              Suggested Searches
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-wrap justify-start gap-3 sm:gap-6 py-4">
            <Button
              variant="outline"
              onClick={() => handleSuggestedSearch("Malaria")}
              className="border border-border bg-transparent text-lg px-4 py-3 sm:px-6 sm:py-5 hover:bg-surface-hover hover:text-text-secondary cursor-pointer"
            >
              Malaria
            </Button>
            <Button
              variant="outline"
              onClick={() => handleSuggestedSearch("Nigeria")}
              className="border border-border bg-transparent text-lg px-4 py-3 sm:px-6 sm:py-5 hover:bg-surface-hover hover:text-text-secondary cursor-pointer"
            >
              Nigeria
            </Button>
            <Button
              variant="outline"
              onClick={() => handleSuggestedSearch("Life Expectancy")}
              className="border border-border bg-transparent text-lg px-4 py-3 sm:px-6 sm:py-5 hover:bg-surface-hover hover:text-text-secondary cursor-pointer"
            >
              Life Expectancy
            </Button>
            <Button
              variant="outline"
              onClick={() => handleSuggestedSearch("Cancer")}
              className="border border-border bg-transparent text-lg px-4 py-3 sm:px-6 sm:py-5 hover:bg-surface-hover hover:text-text-secondary cursor-pointer"
            >
              Cancer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TopNav;
