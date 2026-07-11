import type { Metadata } from "next";
import TodHome from "@/components/tod-home";

export const metadata: Metadata = { title: "TOD — Thoughts Of the Day", description: "A living archive of thoughts, fragments, and ideas by Andre." };

export default function TodPage() { return <TodHome />; }
