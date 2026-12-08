import styles from "../styles/components styles/TopNav.module.css";
import { Link, useNavigate } from "react-router-dom";
import medintelLogo from "../assets/medintel_logo.png";
import { Search } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";

const TopNav = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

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
        <Link to="">
          <img src={medintelLogo} alt="MedIntel logo" width={150} />
        </Link>

        <div className={styles.searchBar} onClick={() => setIsSearchOpen(true)}>
          <Search className={styles.searchIcon} /> <span>Search</span>
        </div>
      </nav>

      <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
        <DialogContent
          className="bg-background sm:max-w-5xl text-text-primary p-8 border border-border"
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          <form
            onSubmit={handleSearch}
            className="w-full flex items-center gap-6 mt-4 border border-border rounded-xl px-4"
          >
            <Search className={styles.searchIcon} />{" "}
            <input
              type="text"
              className="border border-none px-0"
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
          <div className="flex justify-start gap-6 py-4">
            <Button
              variant="outline"
              onClick={() => handleSuggestedSearch("Malaria")}
              className="border border-border bg-transparent text-text-primary text-lg px-6 py-5 hover:bg-surface-hover hover:text-text-secondary cursor-pointer"
            >
              Malaria
            </Button>
            <Button
              variant="outline"
              onClick={() => handleSuggestedSearch("Nigeria")}
              className="border border-border bg-transparent text-text-primary text-lg px-6 py-5 hover:bg-surface-hover hover:text-text-secondary cursor-pointer"
            >
              Nigeria
            </Button>
            <Button
              variant="outline"
              onClick={() => handleSuggestedSearch("Life Expectancy")}
              className="border border-border bg-transparent text-text-primary text-lg px-6 py-5 hover:bg-surface-hover hover:text-text-secondary cursor-pointer"
            >
              Life Expectancy
            </Button>
            <Button
              variant="outline"
              onClick={() => handleSuggestedSearch("Cancer")}
              className="border border-border bg-transparent text-text-primary text-lg px-6 py-5 hover:bg-surface-hover hover:text-text-secondary cursor-pointer"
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
