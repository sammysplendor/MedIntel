import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import medintelLogo from "../assets/medintel_logo.png";
import { toast } from "sonner";

const WelcomeScreen = () => {
  const navigate = useNavigate();

  return (
    <main className="min-h-dvh mx-4 mb-16 px-4 sm:mb-4 sm:px-24 flex flex-col">
      <div className="grid sm:grid-cols-2 gap-8 flex-1">
        {/* LEFT SECTION */}
        <section className="flex flex-col justify-center gap-8">
          <h5 className="text-muted-foreground">
            GLOBAL HEALTH INTELLIGENCE PLATFORM
          </h5>

          <h1>
            Understand the <span className="text-primary">health</span> of our
            world.
          </h1>

          <p>
            MedIntel brings global health data, country-level insights and
            trusted health news together in one place, helping you explore the
            numbers, discover meaningful trends and understand the bigger
            picture of global health.
          </p>

          <Button
            onClick={() => {
              navigate("/Dashboard");
              toast.success("Welcome to MedIntel Dashboard.");
            }}
            className="p-8 text-xl sm:text-2xl text-text-primary cursor-pointer"
          >
            <span className="inline-flex items-center gap-4 animate-shift-right">
              Explore MedIntel
              <ArrowRight className="w-5 h-5 sm:w-7 sm:h-7" />
            </span>
          </Button>

          <div className="flex justify-start items-center gap-4">
            <Badge
              variant="Secondary"
              className="p-4 text-lg sm:text-xl bg-surface"
            >
              DATA
            </Badge>{" "}
            ●
            <Badge
              variant="Secondary"
              className="p-4 text-lg sm:text-xl bg-surface"
            >
              INSIGHT
            </Badge>{" "}
            ●
            <Badge
              variant="Secondary"
              className="p-4 text-lg sm:text-xl bg-surface"
            >
              DISCOVERY
            </Badge>
          </div>
        </section>

        {/* RIGHT SECTION */}
        <section className="flex flex-col justify-center items-center gap-8">
          <span>
            <img
              src={medintelLogo}
              alt="MedIntel logo"
              className="h-auto w-3xl sm:w-4xl"
            />
          </span>
        </section>
      </div>
    </main>
  );
};

export default WelcomeScreen;
