import logo from "../../images/logo.webp";

function Header() {
  return (
    <div className="">
      <div className="navbar border-b">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost ">
              <img src={logo} alt="" className="w-60" />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Welcome</a>
              </li>
              <li>
                <a>Dashboard</a>
              </li>
              <li>
                <details>
                  <summary>Pages</summary>
                  <ul className="p-2">
                    <li>
                      <a>Submenu 1</a>
                    </li>
                    <li>
                      <a>Submenu 2</a>
                    </li>
                  </ul>
                </details>
              </li>
              <li>
                <a>Pricing</a>
              </li>
              <li>
                <a>Sign In</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-white">
            <li>
              <a>Welcome</a>
            </li>
            <li>
              <a>Dashboard</a>
            </li>
            <li>
              <details>
                <summary>Pages</summary>
                <ul className="p-2">
                  <li>
                    <a>Submenu 1</a>
                  </li>
                  <li>
                    <a>Submenu 2</a>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <a>Pricing</a>
            </li>
            <li>
              <a>Sign In</a>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn rounded-full text-white bg-gradient-to-r from-[#dd00ac] via-[#b41eb5] to-[#7f2ec1]">
            Get Started Free
          </a>
        </div>
      </div>
      <div className="hero bg-base-200  w-full">
        <div className="hero-content text-center">
          <div className="w-full">
            <h1 className="text-7xl font-bold">
              Unlock the power of <br /> <span className=" text-transparent bg-clip-text bg-gradient-to-r from-[#4868ce] via-[#9c34c9] to-[#ff3bd4]">ChatenAi Ai</span> with <br /><span className="text-gray-500">smartest Ai</span>
            </h1>
            <p className="py-6 text-slate-700	">
              AI-Powered Copywriting A Game-Changer in Content Creation.
            </p>
            <button className="btn text-white bg-gradient-to-r from-[#dd00ac] via-[#b41eb5] to-[#7f2ec1]">Start waiting for free</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
