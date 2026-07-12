import type { Metadata } from "next";
import TodHome from "@/components/tod-home";

export const metadata: Metadata = { title: "TOD — Thoughts Of the Day", description: "Essays on faith, philosophy, and the occasional line of code." };

export default function TodPage() { return <TodHome />; }
