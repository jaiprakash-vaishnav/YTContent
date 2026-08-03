import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import {useRouter} from "next/router";
import User from "@/layout/client/index.jsx";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export default function Home() {
  return (
    <>
      <h1>YTContent</h1>
    </>
  );
}
