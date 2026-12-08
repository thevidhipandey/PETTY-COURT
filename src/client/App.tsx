import { useGame } from "./hooks/useGame";
import { DevControls } from "./components/DevControls";
import { Header } from "./components/Header";
import { HelpSheet } from "./components/HelpSheet";
import { PlayScreen } from "./components/PlayScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { RanksScreen } from "./components/RanksScreen";
import { Tabs } from "./components/Tabs";

export function App() {
  const game = useGame();
  const isDev =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("dev") === "1";

  return (
    <div className="min-h-screen bg-court-bg text-court-ink">
      <div className="mx-auto flex min-h-screen max-w-[430px] flex-col px-3.5 pb-6 pt-3">
        <Header game={game} />

        <main className="mt-3 flex-1">
          {game.tab === "play" && <PlayScreen game={game} />}
          {game.tab === "ranks" && <RanksScreen game={game} />}
          {game.tab === "profile" && <ProfileScreen game={game} />}
        </main>

        <Tabs tab={game.tab} onChange={game.setTab} />

        {isDev && <DevControls game={game} />}
      </div>

      {game.help && <HelpSheet onClose={() => game.setHelp(false)} />}
    </div>
  );
}

export default App;
