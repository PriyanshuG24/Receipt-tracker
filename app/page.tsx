import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart, Search, Shield, Upload } from "lucide-react";
import Link from "next/link";
import PDFDropzone from "@/components/PDFDropzone";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* hero section */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-blue-50 to-gray-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Intellingent Receipt Tracker
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Track your receipts and expenses with ease. Our intelligent
                receipt tracker helps you save time and money by automatically
                categorizing your expenses and providing insights into your
                spending habits.
              </p>
            </div>
            <div className="space-x-4">
              <Link href="/receipts">
                <Button className="bg-blue-500 hover:bg-blue-600">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features">
                <Button className="bg-gray-500 hover:bg-gray-600">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* pdf drop zone */}
        <div className="mt-12 flex justify-center">
          <div className="relative w-full max-w-3xl rounded-lg border border-gray-200 bg-white shadow-lg overflow-hidden dark:border-gray-800 dark:bg-gray-900">
            <div className="p-6 md:p-8 relative">
              <PDFDropzone />
            </div>
          </div>
        </div>
      </section>
      {/* Features section */}
      <section id="features" className="py-16 md:py-24">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Features
              </h2>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Our intelligent receipt tracker offers a range of features to
                help you manage your expenses and save time.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
              <div className="flex flex-col items-center space-y-2 border border-gray-200 rounded-lg p-6 dark:border-gray-800">
                <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
                  <Upload className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold">Upload Receipts</h3>
                <p className="text-gray-500 dark:text-gray-400 text-center">
                  Drag and Drop your pdf receipts for intelligent tracking
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 border border-gray-200 rounded-lg p-6 dark:border-gray-800">
                <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
                  <Search className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold">Ai Analysis</h3>
                <p className="text-gray-500 dark:text-gray-400 text-center">
                  Automatically analyze your receipts and extract relevant
                  information such as the date, amount, and category.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 border border-gray-200 rounded-lg p-6 dark:border-gray-800">
                <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
                  <BarChart className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold">Expense Insights</h3>
                <p className="text-gray-500 dark:text-gray-400 text-center">
                  Get insights into your expenses and identify areas for
                  improvement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Pricing section */}
      {/* info section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-blue-50 to-gray-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-lighter md:text-4xl">
                Start Tracking Your Receipts Today
              </h2>
              <p className="text-gray-500 md:text-xl dark:text-gray-400">
                Join thousand of users who are already tracking their receipts
                and saving money.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Footer section */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-gradient-to-b from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container px-4 md:px-6 py-8 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-1">
              <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <span className="text-xl font-semibold">Receipt.ai</span>
            </div>
            <div className="mt-4 md:mt-0">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Receipt.ai The smarter way to track your receipts
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
