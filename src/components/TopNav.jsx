import styles from "../styles/components styles/TopNav.module.css";
import { Link, useNavigate } from "react-router-dom";
import medintelLogo from "../assets/medintel_logo.png";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";

const TopNav = ({ isSidebarOpen, onToggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navigate = useNavigate();

  const handleSuggestedSearch = (suggestion) => {
    setSearchQuery(suggestion);
    setIsSearchOpen(false);

    navigate(`/Dashboard/Search_Result?q=${encodeURIComponent(suggestion)}`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    setIsSearchOpen(false);

    navigate(`/Dashboard/Search_Result?q=${encodeURIComponent(query)}`);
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

          <Link to="/Dashboard">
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

          <DialogHeader className="mt-6">
            <DialogTitle className="text-xl sm:text-2xl font-medium text-text-secondary">
              Suggested searches
            </DialogTitle>

            <DialogDescription className="text-sm sm:text-lg text-muted-foreground">
              Explore health topics, countries and indicators.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-wrap gap-2 py-3">
            {[
              "Malaria",
              "Cancer",
              "United States",
              "Nigeria",
              "Life Expectancy",
              "Infant Mortality",
            ].map((suggestion) => (
              <Button
                key={suggestion}
                type="button"
                variant="outline"
                onClick={() => handleSuggestedSearch(suggestion)}
                className="rounded-full border-border bg-transparent px-4 py-2 text-sm sm:text-lg font-normal text-text-secondary hover:bg-surface-hover hover:text-text-primary transition-colors cursor-pointer"
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TopNav;
