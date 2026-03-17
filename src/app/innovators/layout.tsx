import { Metadata } from "next";
import React from "react";
import "../../styles/globals.css";
import InnovatorsNavbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Vedu Innovators",
};

const LayoutPage = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className={`antialiased bg-white`}>
        <InnovatorsNavbar />
        {children}
      </body>
    </html>
  );
};

export default LayoutPage;
