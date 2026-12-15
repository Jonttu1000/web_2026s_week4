import { Link, Outlet } from "react-router";
import { useEffect } from "react";
import { useUserContext } from "../hooks/contextHooks.js";

const Layout = () => {
  const { user, handleAutoLogin } = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, []);

  const linkStyle =
    "block px-4 py-2 rounded-lg text-slate-400 font-semibold hover:text-teal-300 hover:bg-teal-400/10";

  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-10 border-b border-slate-700 bg-[#0b1220]/80 backdrop-blur-lg">
        <ul className="mx-auto flex max-w-[1100px] items-center gap-3 px-6 py-4">
          <li>
            <Link className={linkStyle} to="/">
              Home
            </Link>
          </li>
          <li>
            <Link className={linkStyle} to="/upload">
              Upload
            </Link>
          </li>

          {user ? (
            <>
              <li>
                <Link className={linkStyle} to="/logout">
                  Logout
                </Link>
              </li>
              <li>
                <Link className={linkStyle} to="/profile">
                  Profile
                </Link>
              </li>
            </>
          ) : (
            <li>
              <Link className={linkStyle} to="/login">
                Login
              </Link>
            </li>
          )}
        </ul>
      </nav>

      <main className="mx-auto my-10 max-w-[80%] px-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
