"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Avatar from "@radix-ui/react-avatar";
import { Zap, LayoutDashboard, LogOut, ChevronDown } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface HeaderProps {
  userEmail?: string;
}

export default function Header({ userEmail: userEmailProp }: HeaderProps) {
  const router = useRouter();
  const supabase = createClient();
  const [clientEmail, setClientEmail] = useState<string | null>(null);

  // When no userEmail from server (e.g. client-navigated validate page), read session on client
  useEffect(() => {
    if (userEmailProp !== undefined) return;

    const init = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setClientEmail(session?.user?.email ?? null);
    };
    init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      init();
    });
    return () => subscription.unsubscribe();
  }, [userEmailProp]);

  const userEmail = userEmailProp ?? clientEmail;

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  const initials = userEmail ? userEmail.slice(0, 2).toUpperCase() : "U";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#1e1e2e] bg-[#08080f]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <span className="text-white">AIdealize</span>
        </Link>

        <nav className="flex items-center gap-2">
          {userEmail ? (
            <>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
              <Link
                href="/validate"
                className="px-4 py-2 text-sm bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity font-medium"
              >
                + Validate Idea
              </Link>

              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button className="flex items-center gap-2 ml-2 px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors outline-none">
                    <Avatar.Root className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                      <Avatar.Fallback className="text-xs font-bold text-white">
                        {initials}
                      </Avatar.Fallback>
                    </Avatar.Root>
                    <ChevronDown size={14} className="text-slate-400" />
                  </button>
                </DropdownMenu.Trigger>

                <DropdownMenu.Portal>
                  <DropdownMenu.Content
                    className="min-w-[200px] bg-[#0f0f1a] border border-[#1e1e2e] rounded-xl p-1 shadow-2xl z-50"
                    sideOffset={8}
                    align="end"
                  >
                    <div className="px-3 py-2 border-b border-[#1e1e2e] mb-1">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm text-white truncate">{userEmail}</p>
                    </div>
                    <DropdownMenu.Item
                      onSelect={handleSignOut}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg cursor-pointer outline-none transition-colors"
                    >
                      <LogOut size={14} />
                      Sign out
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/auth/signup"
                className="px-4 py-2 text-sm bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity font-medium"
              >
                Get started free
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
