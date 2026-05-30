import Link from 'next/link';
import { useState } from 'react';
import { BellIcon, UserCircleIcon, MenuIcon, XIcon } from '@heroicons/react/24/outline';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0">
              <span className="text-xl font-bold text-primary-600">AI Study Buddy</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center space-x-6">
              <Link href="/dashboard" className="text-gray-500 hover:text-gray-700 transition-colors">
                Dashboard
              </Link>
              <Link href="/upload" className="text-gray-500 hover:text-gray-700 transition-colors">
                Upload
              </Link>
              <Link href="/chat" className="text-gray-500 hover:text-gray-700 transition-colors">
                Chat
              </Link>
              <Link href="/quiz" className="text-gray-500 hover:text-gray-700 transition-colors">
                Quiz
              </Link>
              <Link href="/flashcards" className="text-gray-500 hover:text-gray-700 transition-colors">
                Flashcards
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              className="p-2 rounded-full hover:bg-gray-100"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <MenuIcon className="h-6 w-6 text-gray-500" />
            </button>
            <Link href="/login" className="btn-link">
              Login
            </Link>
            <Link href="/signup" className="btn-primary">
              Sign Up
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden ${
            isMobileMenuOpen ? 'block' : 'hidden'
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/dashboard"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
            >
              Dashboard
            </Link>
            <Link
              href="/upload"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
            >
              Upload
            </Link>
            <Link
              href="/chat"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
            >
              Chat
            </Link>
            <Link
              href="/quiz"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
            >
              Quiz
            </Link>
            <Link
              href="/flashcards"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
            >
              Flashcards
            </Link>
          </div>
          <div className="border-t border-gray-200 pb-3 pt-4">
            <div className="flex items-center px-5">
              <div className="flex-shrink-0">
                <img
                  className="h-10 w-10 rounded-full"
                  src="/placeholder-user.jpg"
                  alt=""
                />
              </div>
              <div className="ml-3">
                <div className="text-base font-medium text-gray-800">John Doe</div>
                <div className="text-sm text-gray-500">john@example.com</div>
              </div>
            </div>
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link
                href="/profile"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
              >
                Profile
              </Link>
              <Link
                href="/settings"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
              >
                Settings
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex justify-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}