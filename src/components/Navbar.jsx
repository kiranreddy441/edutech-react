import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClasses = ({ isActive }) =>
    `flex items-center text-lg transition-all duration-300 ${
      isActive
        ? "bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold"
        : "text-white hover:text-gray-300"
    }`;

  // One-time gradient definition
  const ActiveGradient = () => (
    <svg width="0" height="0">
      <defs>
        <linearGradient id="activeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#f472b6" />
        </linearGradient>
      </defs>
    </svg>
  );

  return (
    <>
      <ActiveGradient />

      <nav className="w-full px-6 py-4 flex items-center justify-between z-[9999] bg-[#111] shadow-lg h-16 sticky top-0">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10"></div>
          <img
            src="https://frontlinesmedia.in/wp-content/uploads/elementor/thumbs/SalesForce-By-Chaitanya-rcnkyj6r3osj1xr7vzv9w2rudazapz7j4jnq5khmxk.png"
            alt="icon"
            className="w-10 h-10 rounded"
          />
        </div>

        <ul className="flex gap-6 items-center">
          {/* Home */}
          <li>
            <NavLink className={linkClasses} to="/">
              {({ isActive }) => (
                <>
                  <span className="hidden md:inline">Home</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    className="md:hidden"
                    viewBox="0 0 16 16"
                    fill={isActive ? "url(#activeGradient)" : "currentColor"}
                  >
                    <path d="M6.5 14.5v-3.505c0-.245.25-.495.5-.495h2c.25 0 .5.25.5.5v3.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5"/>
                  </svg>
                </>
              )}
            </NavLink>
          </li>

          {/* Companies */}
          <li>
            <NavLink className={linkClasses} to="/companies">
              {({ isActive }) => (
                <>
                  <span className="hidden md:inline">Companies</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    className="md:hidden"
                    viewBox="0 0 16 16"
                    fill={isActive ? "url(#activeGradient)" : "currentColor"}
                  >
                    <path d="M14.763.075A.5.5 0 0 1 15 .5v15a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5V14h-1v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V10a.5.5 0 0 1 .342-.474L6 7.64V4.5a.5.5 0 0 1 .276-.447l8-4a.5.5 0 0 1 .487.022M6 8.694 1 10.36V15h5zM7 15h2v-1.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5V15h2V1.309l-7 3.5z"/>
                    <path d="M2 11h1v1H2zm2 0h1v1H4zm-2 2h1v1H2zm2 0h1v1H4zm4-4h1v1H8zm2 0h1v1h-1zm-2 2h1v1H8zm2 0h1v1h-1zm2-2h1v1h-1zm0 2h1v1h-1zM8 7h1v1H8zm2 0h1v1h-1zm2 0h1v1h-1zM8 5h1v1H8zm2 0h1v1h-1zm2 0h1v1h-1zm0-2h1v1h-1z"/>
                  </svg>
                </>
              )}
            </NavLink>
          </li>

          {/* About */}
          <li>
            <NavLink className={linkClasses} to="/about">
              {({ isActive }) => (
                <>
                  <span className="hidden md:inline">About</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    className="md:hidden"
                    viewBox="0 0 16 16"
                    fill={isActive ? "url(#activeGradient)" : "currentColor"}
                  >
                    <path d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm8.93 4.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM8 5.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/>
                  </svg>
                </>
              )}
            </NavLink>
          </li>
        </ul>

        <div className="invisible w-10 h-10"></div>
      </nav>
    </>
  );
};

export default Navbar;