import NotesView from "@/components/views/NotesView";
import { getFilteredNotes } from "@/lib/content-access";

export default async function NotesPage() {
    const notes = await getFilteredNotes();
    return <NotesView notes={notes} />;
}
