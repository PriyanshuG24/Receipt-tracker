"use client";

import Link from "next/link";
import { Shield } from "lucide-react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
const Header = () => {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  return (
    <div
      className={`p-4 flex justify-between items-center ${isHomePage ? "bg-blue-100" : "bg-white border-blue-100 border-b"}`}
    >
      <Link href="/" className="flex items-center">
        <Shield className="w-6 h-6 text-blue-600 mr-2" />
        <h1 className="text-xl font-semibold">Receipt.ai</h1>
      </Link>
      <div className="flex items-center space-x-4">
        <SignedIn>
          <Link href="/receipts">
            <Button variant="outline">My Receipts</Button>
          </Link>
          <Link href="/manage-plan">
            <Button>Manage Plan</Button>
          </Link>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <SignInButton mode="modal">
            <Button>Login</Button>
          </SignInButton>
        </SignedOut>
      </div>
    </div>
  );
};

export default Header;
