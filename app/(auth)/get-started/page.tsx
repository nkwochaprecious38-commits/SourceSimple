import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
export const metadata = { title: "Get started" };
export default function GetStarted() { return <Suspense><AuthForm mode="signup" /></Suspense>; }
