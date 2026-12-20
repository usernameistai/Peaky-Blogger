import { Link, useNavigate } from "react-router-dom";
import { FaTree } from "react-icons/fa6";
import { PiHamburgerBold } from "react-icons/pi";
import { useEffect, useRef, useState } from "react";
import { GiForkKnifeSpoon } from "react-icons/gi";
import useUser from "../../hooks/useUser";
import { useQueryClient } from "@tanstack/react-query";
import Search from "./Search";
import { useThemeStore } from "../../store/themeStore";
import { MoonStarIcon, SunIcon } from "@animateicons/react/lucide";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const { data: user, isPending, error } = useUser();
  const queryClient = useQueryClient();
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const theme = useThemeStore(state => state.theme);
  const setTheme = useThemeStore(state => state.setTheme);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", handleClickOutside);
    return () => document.removeEventListener("pointerdown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/logout", {
        method: "POST",
        credentials: "include"
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Logout failed:", data.message);
        return;
      };

      queryClient.setQueryData(["user"], null);
      setMenuOpen(false);

      navigate(data.redirectUrl || "/homehub");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const navHover = "inline-block cursor-pointer border-b-2 border-transparent hover:border-[#c6d8b3] border-offset-4 hover:text-[#c6d8b3] text-inherit font-[inherit]";
  const navButton = "cursor-pointer appearance-none border-0 bg-transparent p-0 text-inherit font-[inherit]";

  return (
    <>
      <nav className='sticky top-0 bg-[#41533b] dark:bg-[#1D281E] text-white h-12.5 z-999'>
        <div className="flex flex-row justify-between items-center font-semibold h-full mx-5">
          <div className="flex items-center text-xl my-auto gap-1">
            <Link to="/" className="flex flex-row"><FaTree className="my-auto"/><GiForkKnifeSpoon className="text-2xl" /></Link> 
            <Link to="/" className="hidden sm:flex"> Peaky Blogger </Link>
          </div>
          {isPending || error && <p>Billions and Trillions</p>}
          <Search />
          <div ref={menuRef} className="flex flex-row gap-x-2">
            <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              {theme === 'light' ? (
                <div className="flex items-center gap-x-2 transition-all duration-300">
                  <span className="flex my-auto"><MoonStarIcon size={25} className="text-neutral-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.7)]"/></span>
                </div>
              ) : (
                <div className="flex items-center gap-x-2 transition-all duration-300">
                  <span className="flex my-auto"><SunIcon size={25} className="text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.7)]"/></span>
                </div>
              )}
            </button>

            <ul className="hidden sm:flex flex-row gap-x-2">
              {user ? (
                <>
                  <li className={navHover}>
                    <span>Hello {user.username}</span>
                  </li>
                  <li className={navButton}>
                    <button type="button" onClick={handleLogout} className={navHover}>
                      Sign Out
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li className={navHover}><Link to="/login">Login</Link></li>
                  <li className={navHover}><Link to="/signup">Sign Up</Link></li>
                </>
              )}
            </ul>

            <button className="hover:scale-105" onClick={() => setMenuOpen(open => !open) }>
              <span className="sr-only">Open navigation</span>
              <PiHamburgerBold size={27}/>
            </button>
            {menuOpen && (
              <ul className="flex flex-col gap-y-2 absolute top-10 right-0 bg-[#41533b] dark:bg-[#1D281E] p-4 backdrop-blur-md rounded-sm dark:text-neutral-300">
                <li>
                  <Link to="/homehub" onClick={() => setMenuOpen(false)} className={navHover}> 
                    Homehub 
                  </Link>
                </li>
                <li>
                  <Link to="/walks" onClick={() => setMenuOpen(false)} className={navHover}>
                    Walks 
                  </Link>
                </li>
                { user && ( <li>
                  <Link to="/walks/new" onClick={() => setMenuOpen(false)} className={navHover}> New Walk </Link>
                </li>)}
                <li>
                  <Link to="/about" onClick={() => setMenuOpen(false)} className={navHover}>
                    About 
                  </Link>
                </li>
                <li>
                  <Link to="/contact" onClick={() => setMenuOpen(false)} className={navHover}>
                    Contact 
                  </Link>
                </li>
                { user && ( <li>
                  <Link to="/contactform" onClick={() => setMenuOpen(false)} className={navHover}> Contact Form</Link>
                </li>)}
                <li>
                  <Link to="/gallery" onClick={() => setMenuOpen(false)} className={navHover}>
                    Gallery 
                  </Link>
                </li>
                <li>
                  <Link to="/walks-map" onClick={() => setMenuOpen(false)} className={navHover}>
                    Map of Walks 
                  </Link>
                </li>
                {user ? (
                  <>
                    <li>
                      <span className={navHover}>Hello {user.username}</span>
                    </li>
                    <li className={navButton}>
                      <button type="button" onClick={handleLogout} className={navHover}>
                        Sign Out
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li className={navHover}>
                      <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                    </li>
                    <li className={navHover}>
                      <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign Up</Link>
                    </li>
                  </>
                )}
              </ul>                
            )}

          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar;