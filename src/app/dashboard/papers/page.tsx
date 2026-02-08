import PapersView from "@/components/views/PapersView";
import { getFilteredPapers } from "@/lib/content-access";

export default async function PapersPage() {
    const papers = await getFilteredPapers();
    return <PapersView papers={papers} />;
}
