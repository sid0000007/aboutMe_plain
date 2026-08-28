import { ExternalLink } from "lucide-react";
import Link from "next/link";
import data from "../data/data.json";
import Navigation from "../components/navigation";

export default function NotesPage() {
  const { notes } = data;

  return (
    <div className="max-w-2xl mx-auto px-8 py-8">
      <Navigation />

      {/* Main Content */}
      <div className="max-w-2xl">
        <div className="space-y-5 text-gray-800 leading-relaxed">
          {/* Notes Content */}
          <div>
            <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-2">
              Notes
            </h2>
            {notes.map((note, index) => (
              <div
                key={index}
                className={index < notes.length - 1 ? "mb-4" : ""}
              >
                <div className="flex justify-between items-baseline">
                  <span className="font-medium text-sm text-gray-900">
                    {note.title}
                  </span>
                  <Link
                    href={note.url}
                    target="_blank"
                    className="text-gray-500 hover:underline text-sm"
                  >
                    <ExternalLink size={14} />
                  </Link>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {note.excerpt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
