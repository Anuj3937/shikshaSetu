"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookText, PlayCircle, MessageCircle, Eye } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";

export default function LessonPage() {
  const router = useRouter();

const { user } = useAuth();
const studentClass =
  user?.role === "student" ? (user.className as string | undefined) : undefined;
// (Optional quick check)
 console.log("studentClass from auth:", studentClass, "role:", user?.role);

  const [ebookSubject, setEbookSubject] = useState("");
  const [ebookChapter, setEbookChapter] = useState("");
  const [ebookLanguage, setEbookLanguage] = useState("");

  const [audioSubject, setAudioSubject] = useState("");
  const [audioChapter, setAudioChapter] = useState("");

  const [explainSubject, setExplainSubject] = useState("");
  const [explainChapter, setExplainChapter] = useState("");

  const [quizSubject, setQuizSubject] = useState("");
  const [quizChapter, setQuizChapter] = useState("");

  const subjects = ["Science", "Maths", "SSC"];
// One unified map for 7, 8, 9
const chaptersByClass: Record<"7" | "8" | "9", Record<string, string[]>> = {
  "7": {
    Science: ["Air", "Environment and Earth", "Universe"],
    SSC: ["Akhbar", "Birbal", "Shivaji"],
    Maths: ["Numbers", "Equations", "Geometry"],
  },
  "8": {
    Science: ["Animal Tissue", "Plant Tissue", "Pressure"],
    SSC: ["Maharana Pratap", "Maurya Dynasty", "Tanali Rama"],
    Maths: ["Fractions", "Linear Equations", "Area and Volume"],
  },
  "9": {
    Science: ["Is Matter Around Us Pure", "Motion", "Cell Fundamental Unit of Life"],
    Maths: ["Number System", "Polynomials", "Coordinate Geometry"],
    SSC: [
      "French Revolution",
      "India Size and Location",
      "What is Democracy Why Democracy",
      "The Story of Village Palampur",
    ],
  },
};

const getClassNumber = (className?: string | null) => {
  if (!className) return "9";
  const m = String(className).match(/\d+/);
  return m ? m[0] : "9";
};

const getChaptersFor = (subject: string, className?: string | null) => {
  const cls = getClassNumber(className) as "7" | "8" | "9";
  return chaptersByClass[cls]?.[subject] ?? [];
};

  const languages = [
    "Hindi",
    "Marathi",
    "Bengali",
    "Tamil",
    "English",
    "Punjabi",
    "Assamese",
  ];

  // Build PDF path
  const getPdfPath = (subject: string, chapter: string, language: string) => {
    if (!subject || !chapter || !language) return null;
    const cleanChapter = chapter.replace(/\s+/g, "");
    return `/pdfs/${subject}/${language}/${cleanChapter}.pdf`;
  };

  const getAudioPath = (subject: string, chapter: string) => {
    if (!subject || !chapter) return null;
    const cleanChapter = chapter.replace(/\s+/g, "");
    return `/audio/${subject}/${cleanChapter}.mp3`;
  };

  const ebookPdf = getPdfPath(ebookSubject, ebookChapter, ebookLanguage);
  const audioUrl = getAudioPath(audioSubject, audioChapter);

  return (
    <div className="min-h-screen p-6 max-w-6xl mx-auto bg-gradient-to-b from-[#D8EDFF] via-[#EAF4FF] to-[#BFDFFF]">
      <h1 className="text-4xl font-bold mb-10 text-center text-blue-700">
        Start a New Lesson
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* E-book */}
        <div className="relative bg-gradient-to-br from-purple-200 via-purple-100 to-purple-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden">
          <BookText className="absolute -top-10 -left-10 h-40 w-40 text-purple-300 opacity-40 rotate-12" />
          <BookText className="h-12 w-12 text-purple-600 mb-4" />
          <h2 className="text-2xl font-semibold mb-2 text-purple-700">E-book</h2>
          <p>Read chapters from your subjects at your own pace.</p>

          <div className="mt-4 space-y-3">
            <select
              className="w-full p-3 border rounded-lg"
              value={ebookSubject}
              onChange={(e) => {
                setEbookSubject(e.target.value);
                setEbookChapter("");
                setEbookLanguage("");
              }}
            >
              <option value="">Select Subject</option>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            {ebookSubject && (
              <select
                className="w-full p-3 border rounded-lg"
                value={ebookChapter}
                onChange={(e) => {
                  setEbookChapter(e.target.value);
                  setEbookLanguage("");
                }}
              >
                <option value="">Select Chapter</option>
    {getChaptersFor(ebookSubject, studentClass).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            )}

            {ebookChapter && (
              <select
                className="w-full p-3 border rounded-lg"
                value={ebookLanguage}
                onChange={(e) => setEbookLanguage(e.target.value)}
              >
                <option value="">Select Language</option>
                {languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            )}

            {ebookPdf && (
              <a
                href={ebookPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                Open E-book PDF
              </a>
            )}
          </div>
        </div>

        {/* Audio Book */}
        <div className="relative bg-gradient-to-br from-green-200 via-green-100 to-green-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden">
          <PlayCircle className="absolute -top-10 -right-10 h-40 w-40 text-green-300 opacity-40 rotate-12" />
          <PlayCircle className="h-12 w-12 text-green-600 mb-4" />
          <h2 className="text-2xl font-semibold mb-2 text-green-700">Audio Book</h2>
          <p>Listen to chapters on the go.</p>

          <div className="mt-4 space-y-3">
            <select
              className="w-full p-3 border rounded-lg"
              value={audioSubject}
              onChange={(e) => {
                setAudioSubject(e.target.value);
                setAudioChapter("");
              }}
            >
              <option value="">Select Subject</option>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            {audioSubject && (
              <select
                className="w-full p-3 border rounded-lg"
                value={audioChapter}
                onChange={(e) => setAudioChapter(e.target.value)}
              >
                <option value="">Select Chapter</option>
    {getChaptersFor(audioSubject, studentClass).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            )}

            {audioUrl && (
              <a
                href={audioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Play Audio
              </a>
            )}
          </div>
        </div>

        {/* Chapter Explanation */}
        <div className="relative bg-gradient-to-br from-pink-200 via-pink-100 to-pink-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden">
          <MessageCircle className="absolute -bottom-10 -left-10 h-40 w-40 text-pink-300 opacity-40 rotate-12" />
          <MessageCircle className="h-12 w-12 text-pink-600 mb-4" />
          <h2 className="text-2xl font-semibold mb-2 text-pink-700">Chapter Explanation</h2>
          <p>Get simplified summaries and notes generated by AI.</p>

          <div className="mt-4 space-y-3">
            <select
              className="w-full p-3 border rounded-lg"
              value={explainSubject}
              onChange={(e) => {
                setExplainSubject(e.target.value);
                setExplainChapter("");
              }}
            >
              <option value="">Select Subject</option>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            {explainSubject && (
              <select
                className="w-full p-3 border rounded-lg"
                value={explainChapter}
                onChange={(e) => setExplainChapter(e.target.value)}
              >
                <option value="">Select Chapter</option>
    {getChaptersFor(explainSubject, studentClass).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            )}

            {explainSubject && explainChapter && (
              <a
                href={`/explanations/${explainSubject}/${explainChapter.replace(
                  /\s+/g,
                  ""
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition"
              >
                Open Explanation
              </a>
            )}
          </div>
        </div>

        {/* Personalized Quiz */}
        <div className="relative bg-gradient-to-br from-yellow-200 via-yellow-100 to-yellow-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden">
          <Eye className="absolute -bottom-10 -right-10 h-40 w-40 text-yellow-300 opacity-40 rotate-12" />
          <Eye className="h-12 w-12 text-yellow-600 mb-4" />
          <h2 className="text-2xl font-semibold mb-2 text-yellow-700">
            Personalized Quiz
          </h2>
          <p>Test your understanding with AI-generated quizzes.</p>

          <div className="mt-4 space-y-3">
            <select
              className="w-full p-3 border rounded-lg"
              value={quizSubject}
              onChange={(e) => {
                setQuizSubject(e.target.value);
                setQuizChapter("");
              }}
            >
              <option value="">Select Subject</option>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            {quizSubject && (
              <select
                className="w-full p-3 border rounded-lg"
                value={quizChapter}
                onChange={(e) => setQuizChapter(e.target.value)}
              >
                <option value="">Select Chapter</option>
    {getChaptersFor(quizSubject, studentClass).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            )}

            {quizSubject && quizChapter && (
              <button
                onClick={() =>
                  router.push(
                    `/student/quiz?subject=${quizSubject}&chapter=${quizChapter}&level=Easy`
                  )
                }
                className="mt-4 inline-block px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition"
              >
                Start Quiz
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
