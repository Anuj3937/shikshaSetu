'use client';

import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { BookText, MessageCircle, Eye } from 'lucide-react';

type Activity = {
  type: 'quiz' | 'question';
  title: string;
  score?: number;
  status?: string;
  time: string;
};

export default function StudentDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [recentActivity, setRecentActivity] = useState<Activity[] | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }

    const t = setTimeout(() => {
      setRecentActivity([
        { type: 'quiz', title: 'Science: Chapter 1', score: 85, time: '1 day ago' },
        { type: 'question', title: 'History: Chapter 1', status: 'Teacher replied', time: '3 days ago' },
      ]);
    }, 500);

    return () => clearTimeout(t);
  }, [user, loading, router]);

  if (loading || !user) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-gradient-to-br from-[#F8FAFF] via-[#F4F1FF] to-[#FFF7FB] text-gray-800 overflow-hidden">
      {/* Soft, separated background blobs (repositioned & toned for contrast) */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[28rem] h-[28rem] bg-sky-200 rounded-full blur-3xl opacity-35" />
      <div className="pointer-events-none absolute top-1/3 -right-20 w-[26rem] h-[26rem] bg-rose-200 rounded-full blur-3xl opacity-30" />
      <div className="pointer-events-none absolute bottom-[-6rem] left-1/4 w-[22rem] h-[22rem] bg-indigo-200 rounded-full blur-3xl opacity-25" />

      <div className="relative z-10 p-6 max-w-6xl mx-auto w-full">
        <h1 className="text-4xl font-bold mb-10 text-center text-indigo-900 drop-shadow-sm">
          Welcome, {user.name || user.displayName || 'Student'}!
        </h1>

        {/* Main Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Start Lesson (cool blue) */}
          <div
            className="relative bg-gradient-to-br from-[#E6F0FF] via-[#D9E9FF] to-[#C7DEFF] p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-transform hover:-translate-y-1 overflow-hidden cursor-pointer ring-1 ring-blue-100"
            onClick={() => router.push('/student/lesson')}
          >
            <BookText className="absolute -top-12 -left-12 h-44 w-44 text-blue-300/50 rotate-12" />
            <BookText className="h-12 w-12 text-blue-700 mb-4" />
            <h2 className="text-2xl font-semibold mb-2 text-blue-800">Start a New Lesson</h2>
            <p className="text-blue-900/80">Jump into your next chapter with our AI Tutor.</p>
            <Button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white transition-transform hover:scale-[1.03]">
              Go to section
            </Button>
          </div>

          {/* Ask a Question (mint/teal) */}
          <Link href="/student/ask_question">
            <div className="relative bg-gradient-to-br from-[#DFF8F0] via-[#CCF2E6] to-[#BFEBDC] p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-transform hover:-translate-y-1 overflow-hidden cursor-pointer ring-1 ring-emerald-100">
              <MessageCircle className="absolute -top-12 -right-12 h-44 w-44 text-emerald-300/60 rotate-12" />
              <MessageCircle className="h-12 w-12 text-emerald-700 mb-4" />
              <h2 className="text-2xl font-semibold mb-2 text-emerald-800">Ask a Question</h2>
              <p className="text-emerald-900/80">Stuck on a concept? Get instant help.</p>
              <Button className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white transition-transform hover:scale-[1.03]">
                Go to section
              </Button>
            </div>
          </Link>

          {/* Join Community (peach/rose) */}
          <Link href="/student/community">
            <div className="relative bg-gradient-to-br from-[#FFE9EE] via-[#FFDDE4] to-[#FFD0DA] p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-transform hover:-translate-y-1 overflow-hidden cursor-pointer ring-1 ring-rose-100">
              <Eye className="absolute -bottom-12 -right-12 h-44 w-44 text-rose-300/60 -rotate-6" />
              <Eye className="h-12 w-12 text-rose-700 mb-4" />
              <h2 className="text-2xl font-semibold mb-2 text-rose-800">Join the Community</h2>
              <p className="text-rose-900/80">Collaborate and learn with your peers.</p>
              <Button className="mt-4 bg-rose-600 hover:bg-rose-700 text-white transition-transform hover:scale-[1.03]">
                Go to section
              </Button>
            </div>
          </Link>
        </div>

        {/* Recent Activity Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center text-indigo-900 drop-shadow-sm">
            Recent Activity
          </h2>
          {recentActivity === null ? (
            <p className="text-center text-gray-600">Loading activities...</p>
          ) : recentActivity.length === 0 ? (
            <p className="text-center text-gray-600">No recent activities</p>
          ) : (
            <ul className="space-y-4">
              {recentActivity.map((activity, index) => (
                <li
                  key={index}
                  className={`relative p-4 rounded-2xl shadow hover:shadow-lg transition overflow-hidden ring-1 ${
                    activity.type === 'quiz'
                      ? 'bg-gradient-to-br from-[#EFE8FF] via-[#E7E0FF] to-[#DDF0FF] ring-indigo-100'
                      : 'bg-gradient-to-br from-[#E7FBF5] via-[#DFF7F0] to-[#F0FCFA] ring-teal-100'
                  }`}
                >
                  <BookText className="absolute -top-6 -right-6 h-24 w-24 text-gray-300/40 rotate-12" />
                  {activity.type === 'quiz' ? (
                    <>
                      <p className="font-semibold text-indigo-800">
                        Completed quiz for '{activity.title}'
                      </p>
                      <p className="text-indigo-700">Score: {activity.score}%</p>
                      <p className="text-sm text-indigo-600">{activity.time}</p>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold text-emerald-800">
                        Asked a question in '{activity.title}'
                      </p>
                      <p className="text-emerald-700">Status: {activity.status}</p>
                      <p className="text-sm text-emerald-600">{activity.time}</p>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
