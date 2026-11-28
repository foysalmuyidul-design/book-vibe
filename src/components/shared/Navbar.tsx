import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/book.ico";

const Navbar = () => {
  const navLinks = (
    <>
      <li className="text-xl">
        <Link href={"/"}>Home</Link>
      </li>

      <li className="text-xl">
        <Link href={"/listedbooks"}>Listed Books</Link>
      </li>
      <li className="text-xl">
        <Link href={"/pagestoread"}>Pages to Read</Link>
      </li>
    </>
  );
  return (
    <div className="navbar py-5 px-0">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              aria-label="Menu"
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {navLinks}
          </ul>
        </div>
        <div>
          <Link href={"/"}  className="flex gap-2">
            <Image src={Logo} alt="Book Vibe" width={30} height={30} />
            <h2 className=" text-2xl font-bold">Book Vibe</h2>
          </Link>
          
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{navLinks}</ul>
      </div>
      <div className="navbar-end flex gap-3">
        <button className="btn btn-success text-white">Sign In</button>
        <button className="btn btn-info text-white">Sign Up</button>
      </div>
    </div>
  );
};
export default Navbar;
