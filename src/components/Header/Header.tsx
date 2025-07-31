import React, { useEffect, useState } from "react";
import {
  UserCircleIcon,
  CubeTransparentIcon,
  CodeBracketSquareIcon,
  ChevronDownIcon,
  Cog6ToothIcon,
  InboxArrowDownIcon,
  LifebuoyIcon,
  PowerIcon,
  Bars2Icon,
} from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

// Types
interface ProfileMenuItem {
  label: string;
  icon: React.ElementType;
}

interface NavLink {
  name: string;
  to: string;
  icon: React.ElementType;
}

// Profile Menu
const profileMenuItems: ProfileMenuItem[] = [
  { label: "My Profile", icon: UserCircleIcon },
  { label: "Edit Profile", icon: Cog6ToothIcon },
  { label: "Inbox", icon: InboxArrowDownIcon },
  { label: "Help", icon: LifebuoyIcon },
  { label: "Sign Out", icon: PowerIcon },
];

function ProfileMenu() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isOpen && !target.closest('[data-profile-menu]')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative" data-profile-menu>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 rounded-full py-0.5 pr-2 pl-0.5 text-gray-500 hover:text-gray-900 transition-colors"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <img
          className="h-8 w-8 rounded-full border border-gray-900 p-0.5"
          src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=1480&q=80"
          alt="user avatar"
        />
        <ChevronDownIcon 
          className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`} 
        />
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
          <div className="py-1">
            {profileMenuItems.map(({ label, icon: Icon }, idx) => {
              const isLastItem = idx === profileMenuItems.length - 1;
              return (
                <button
                  key={label}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-2 w-full px-4 py-2 text-sm text-left hover:bg-gray-50 transition-colors ${
                    isLastItem
                      ? "hover:bg-red-50 text-red-500"
                      : "text-gray-700"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isLastItem ? "text-red-500" : ""}`} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// Nav List
const navLinks: NavLink[] = [
  { name: "Movies", to: "/movies", icon: CubeTransparentIcon },
  { name: "Countries", to: "/countries", icon: CodeBracketSquareIcon },
];

function NavList({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <ul className={`flex ${isMobile ? "flex-col gap-2" : "flex-row items-center gap-4"}`}>
      {navLinks.map(({ name, to, icon: Icon }) => (
        <li key={name}>
          <Link
            to={to}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 px-3 py-2 hover:bg-gray-50 rounded-full transition-colors"
          >
            <Icon className="h-5 w-5 text-gray-400" />
            <span>{name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Main Header Component
export function Header() {
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 960) {
        setIsNavOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="bg-white shadow-md px-4 py-2 lg:px-8 rounded-none lg:rounded-full max-w-screen-xl mx-auto mt-4">
      <div className="flex items-center justify-between">
        <Link 
          to="/" 
          className="text-lg font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          🎬 Movies App
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex gap-6 items-center">
          <NavList />
          <button className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
            Log In
          </button>
          <ProfileMenu />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsNavOpen(!isNavOpen)}
          className="lg:hidden p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
          aria-expanded={isNavOpen}
          aria-label="Toggle navigation menu"
        >
          <Bars2Icon className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Navigation */}
      {isNavOpen && (
        <div className="lg:hidden mt-2 border-t border-gray-200 pt-2">
          <NavList isMobile />
        </div>
      )}
    </nav>
  );
}
