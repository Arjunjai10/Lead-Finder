import React from "react";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r flex flex-col hidden md:flex">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900">Lead Finder</h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link href="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
            Dashboard
          </Link>
          <Link href="/dashboard/businesses" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
            Businesses
          </Link>
          <Link href="/dashboard/leads" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
            Pipeline
          </Link>
          <Link href="/dashboard/outreach" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
            Outreach
          </Link>
          <Link href="/dashboard/followups" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
            Follow-ups
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-800">Overview</h1>
          <div>
            {/* User menu placeholder */}
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
