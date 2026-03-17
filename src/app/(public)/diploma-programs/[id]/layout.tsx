import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
    title: "Vedu | Diplomas",
}

const LayoutPage = ({ children }: { children: React.ReactNode }) => {
  return <main>{children}</main>;
};

export default LayoutPage;
