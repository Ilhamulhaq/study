import Head from 'next/head';
import Image from 'next/image';
import { useState } from 'react';
import Navbar from '../components/navbar';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <>
      <Head>
        <title>AI Study Buddy - Your AI-Powered Learning Assistant</title>
        <meta name="description" content="Upload your study materials and chat with AI to understand concepts, generate quizzes, flashcards, and more." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main className="min-h-[calc(100vh-64px)] pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="py-16">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl">
                Transform Your Study Materials into Interactive Learning
              </h1>
              <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
                Upload your PDFs, notes, and images to chat with AI, generate quizzes, flashcards, and personalized study plans.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  className="px-8 py-3 text-lg"
                  variant="primary"
                >
                  Get Started — Free
                </Button>
                <Button
                  className="px-8 py-3 text-lg"
                  variant="secondary"
                >
                  How It Works
                </Button>
              </div>
            </div>
          </section>

          <section className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                Features
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Image
                        src="/icons/chat.svg"
                        alt="Chat icon"
                        width={48}
                        height={48}
                        className="text-primary-600"
                      />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        AI Chat with Notes
                      </h3>
                      <p className="text-gray-600">
                        Ask questions about your uploaded materials and get instant, context-aware answers with source citations.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Image
                        src="/icons/quiz.svg"
                        alt="Quiz icon"
                        width={48}
                        height={48}
                        className="text-primary-600"
                      />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Smart Quiz Generator
                      </h3>
                      <p className="text-gray-600">
                        Generate personalized quizzes with multiple difficulty levels and question types to test your knowledge.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Image
                        src="/icons/flashcard.svg"
                        alt="Flashcard icon"
                        width={48}
                        height={48}
                        className="text-primary-600"
                      />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Interactive Flashcards
                      </h3>
                      <p className="text-gray-600">
                        Automatically create flashcards with spaced repetition to boost long-term retention.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Image
                        src="/icons/planner.svg"
                        alt="Planner icon"
                        width={48}
                        height={48}
                        className="text-primary-600"
                      />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        AI Study Planner
                      </h3>
                      <p className="text-gray-600">
                        Get personalized daily and weekly study schedules based on your goals and available time.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Image
                        src="/icons/summary.svg"
                        alt="Summary icon"
                        width={48}
                        height={48}
                        className="text-primary-600"
                      />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Smart Summarizer
                      </h3>
                      <p className="text-gray-600">
                        Generate quick summaries, detailed breakdowns, and revision notes from any study material.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Image
                        src="/icons/voice.svg"
                        alt="Voice icon"
                        width={48}
                        height={48}
                        className="text-primary-600"
                      />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Voice Features
                      </h3>
                      <p className="text-gray-600">
                        Ask questions by voice and listen to AI explanations for hands-free learning.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                How It Works
              </h2>
              <div className="grid gap-8 sm:grid-cols-3">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary-100 text-primary-600 mb-4">
                    <Image
                      src="/icons/upload.svg"
                      alt="Upload icon"
                      width={24}
                      height={24}
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Upload Your Materials
                  </h3>
                  <p className="text-gray-600">
                    Upload PDFs, DOCX, PPT, TXT, or images. Our AI processes and extracts text for understanding.
                  </p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary-100 text-primary-600 mb-4">
                    <Image
                      src="/icons/process.svg"
                      alt="Process icon"
                      width={24}
                      height={24}
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    AI Understands Content
                  </h3>
                  <p className="text-gray-600">
                    Our AI analyzes your materials, creates embeddings, and builds a knowledge base for accurate responses.
                  </p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary-100 text-primary-600 mb-4">
                    <Image
                      src="/icons/interact.svg"
                      alt="Interact icon"
                      width={24}
                      height={24}
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Chat, Learn, and Excel
                  </h3>
                  <p className="text-gray-600">
                    Ask questions, generate quizzes, create flashcards, and get personalized study plans to master your subjects.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                Trusted by Students Worldwide
              </h2>
              <div className="grid gap-8 sm:grid-cols-4">
                <div className="flex items-center justify-center">
                  <Image
                    src="/logos/university1.png"
                    alt="University 1"
                    width={120}
                    height={40}
                  />
                </div>
                <div className="flex items-center justify-center">
                  <Image
                    src="/logos/university2.png"
                    alt="University 2"
                    width={120}
                    height={40}
                  />
                </div>
                <div className="flex items-center justify-center">
                  <Image
                    src="/logos/university3.png"
                    alt="University 3"
                    width={120}
                    height={40}
                  />
                </div>
                <div className="flex items-center justify-center">
                  <Image
                    src="/logos/university4.png"
                    alt="University 4"
                    width={120}
                    height={40}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                Ready to Transform Your Study Routine?
              </h2>
              <p className="mt-6 text-center max-w-2xl mx-auto text-gray-600">
                Join thousands of students who are already improving their learning outcomes with AI Study Buddy.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  className="px-8 py-3 text-lg"
                  variant="primary"
                >
                  Start Learning Free
                </Button>
                <Button
                  className="px-8 py-3 text-lg"
                  variant="outline"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white font-semibold mb-4">AI Study Buddy</h3>
              <p className="mb-4">Empowering students with AI-powered learning tools.</p>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-white">
                  <Image src="/icons/facebook.svg" alt="Facebook" width={24} height={24} />
                </a>
                <a href="#" className="hover:text-white">
                  <Image src="/icons/twitter.svg" alt="Twitter" width={24} height={24} />
                </a>
                <a href="#" className="hover:text-white">
                  <Image src="/icons/instagram.svg" alt="Instagram" width={24} height={24} />
                </a>
                <a href="#" className="hover:text-white">
                  <Image src="/icons/linkedin.svg" alt="LinkedIn" width={24} height={24} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <nav className="space-y-2">
                <a href="#" className="hover:text-white">Features</a>
                <a href="#" className="hover:text-white">How It Works</a>
                <a href="#" className="hover:text-white">Pricing</a>
                <a href="#" className="hover:text-white">Blog</a>
              </nav>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <nav className="space-y-2">
                <a href="#" className="hover:text-white">About Us</a>
                <a href="#" className="hover:text-white">Careers</a>
                <a href="#" className="hover:text-white">Press</a>
                <a href="#" className="hover:text-white">Contact</a>
              </nav>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <nav className="space-y-2">
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-white">Terms of Service</a>
                <a href="#" className="hover:text-white">Cookie Policy</a>
                <a href="#" className="hover:text-white">Security</a>
              </nav>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm">
            &copy; {new Date().getFullYear()} AI Study Buddy. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}