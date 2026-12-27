import { Link, useLocation } from "react-router-dom";
import { Film, Heart } from "lucide-react";

export default function Header() {
  const { pathname } = useLocation();
  const isSaved = pathname === "/favorites";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060b16]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white shadow-lg shadow-blue-500/20">
            <Film size={22} />
          </div>
          <div>
            <h1 className="text-base font-bold leading-tight text-white">
              ReelFinder
            </h1>
            <p className="text-xs text-slate-400">Search, save, rewatch.</p>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            to="/"
            className={`text-sm font-medium transition ${
              !isSaved ? "text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            Discover
          </Link>
          <Link
            to="/favorites"
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
              isSaved
                ? "bg-white text-slate-900"
                : "bg-slate-800/80 text-white hover:bg-slate-700"
            }`}
          >
            <Heart
              size={15}
              className={isSaved ? "fill-slate-900" : "fill-white"}
            />
            Saved
          </Link>
        </nav>
      </div>
    </header>
  );
}
