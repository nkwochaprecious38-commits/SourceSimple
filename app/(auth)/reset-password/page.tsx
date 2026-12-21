import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
export const metadata = { title: "Reset password" };
export default function Reset() { return <Suspense><AuthForm mode="reset" /></Suspense>; }
