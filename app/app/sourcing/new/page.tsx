import { Suspense } from "react";
import { PageHead } from "@/components/AppUi";
import { NewEventForm } from "@/components/SourcingForms";
export const metadata = { title: "New sourcing event" };
export default function New() { return <><PageHead title="New sourcing event" sub="Describe what you need. You will generate the questionnaire on the next screen." /><Suspense><NewEventForm /></Suspense></>; }
