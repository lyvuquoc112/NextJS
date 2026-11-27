import Link from "next/link";
import React, { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/**Header */}
      <header className="bg-purple-800 text-white p-4">
        <nav>
          <ul className="flex space-x-4">
            <li>
              <Link
                href="/simple-dashboard/"
                className="block py-2 px-4 rounded-md hover:bg-white hover:text-black transition duration-300"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/simple-dashboard/about"
                className="block py-2 px-4 rounded-md hover:bg-white hover:text-black transition duration-300"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/simple-dashboard/contact"
                className="block py-2 px-4 rounded-md hover:bg-white hover:text-black transition duration-300"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      {/**Main  */}
      <div className="flex flex-1">
        {/**Sidebar */}
        <aside className="w-64 bg-purple-200 p-4">
          <ul>
            <li>
              <Link
                href="/simple-dashboard/category/design"
                className="block py-2 hover:bg-purple-300"
              >
                Desgin
              </Link>
            </li>
            <li>
              <Link
                href="/simple-dashboard/category/technology"
                className="block py-2 hover:bg-purple-300"
              >
                Technology
              </Link>
            </li>
            <li>
              <Link
                href="/simple-dashboard/category/business"
                className="block py-2 hover:bg-purple-300"
              >
                Business
              </Link>
            </li>
          </ul>
        </aside>

        {/**Main Content */}
        <main className="flex-1 p-6 bg-white">{children}</main>

        {/**Footer */}
      </div>
      <footer className="bg-purple-800 text-white text-center p-4 mt-4">
        <p>&copy; 2026 My Company. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
