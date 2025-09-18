
'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Menu, LogOut, LayoutDashboard, Briefcase, AlertTriangle, Receipt, Users, UsersRound } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hasAccount, setHasAccount] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setIsClient(true);
    const checkUserStatus = () => {
        const userIsLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const userHasAccount = localStorage.getItem('hasAccount') === 'true';
        const userIsGuest = localStorage.getItem('isGuest') === 'true';
        const userIsAdmin = userIsLoggedIn && localStorage.getItem('userType') === 'admin';
        
        setIsLoggedIn(userIsLoggedIn);
        setHasAccount(userHasAccount);
        setIsGuest(userIsGuest);
        setIsAdmin(userIsAdmin);

        if (userIsLoggedIn) {
          setUserName(localStorage.getItem('userName'));
          setUserEmail(localStorage.getItem('userEmail'));
        }
    };

    checkUserStatus(); // Initial check and on path change

    // This listens for storage changes to sync login state across tabs.
    window.addEventListener('storage', checkUserStatus);

    return () => {
      window.removeEventListener('storage', checkUserStatus);
    };
  }, [pathname]);


  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('isGuest');
    localStorage.removeItem('userType');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    setIsLoggedIn(false);
    setIsGuest(false);
    setIsAdmin(false);
    setUserName(null);
    setUserEmail(null);
    // Note: 'hasAccount' is not removed, so we remember the user has an account.
    router.push('/login');
    setIsMobileMenuOpen(false);
  };
  
  const handleExitGuest = () => {
    localStorage.removeItem('isGuest');
    setIsGuest(false);
    router.push('/login');
    setIsMobileMenuOpen(false);
  };

  const getInitials = (name: string | null) => {
    if (!name) return 'A';
    const names = name.split(' ');
    if (names.length > 1) {
        return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/register');


  const navLinks = isAdmin
    ? [
        { href: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard /> },
        { href: '/admin/projects', label: 'Projects', icon: <Briefcase /> },
        { href: '/admin/emergency', label: 'Emergency', icon: <AlertTriangle /> },
        { href: '/admin/transactions', label: 'Transactions', icon: <Receipt /> },
        { href: '/admin/donors', label: 'Donors', icon: <Users /> },
        { href: '/admin/staff', label: 'Staff', icon: <UsersRound /> },
      ]
    : [
        { href: '/', label: 'Home' },
        { href: '/projects', label: 'Projects' },
        ...(isLoggedIn ? [
          { href: '/dashboard', label: 'Impact' },
          { href: '/history', label: 'History' },
        ] : [])
      ];

  const MainNavLinks = () => (
    <>
      {navLinks.map((link) => (
        <Button variant="ghost" asChild key={link.href} data-active={pathname === link.href}>
          <Link href={link.href}>
            {link.icon}
            {link.label}
          </Link>
        </Button>
      ))}
    </>
  );

  const MobileMainNavLinks = () => (
    <>
       {navLinks.map((link) => (
         <Button variant="ghost" asChild className="justify-start" key={link.href} data-active={pathname === link.href} onClick={() => setIsMobileMenuOpen(false)}>
          <Link href={link.href}>
            {link.icon}
            {link.label}
          </Link>
        </Button>
      ))}
    </>
  );

  const logoHref = isAdmin ? '/admin/dashboard' : '/';

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo href={logoHref} />

        {/* Desktop Navigation */}
        <nav className="ml-auto hidden items-center space-x-2 md:flex">
          {!isAuthPage && <MainNavLinks />}

          {isClient && (
            isLoggedIn ? (
              <>
                {!isAuthPage && !isAdmin && (
                   <Button variant="ghost" asChild data-active={pathname === '/account'}>
                      <Link href="/account">Account</Link>
                    </Button>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback>{getInitials(userName)}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{userName}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {userEmail}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                {!isAuthPage && isGuest && (
                    <Button variant="ghost" onClick={handleExitGuest}>
                      Exit
                    </Button>
                )}
                {!isAuthPage && !isGuest && (
                  <>
                    <Button variant="ghost" asChild>
                      <Link href="/login">Login</Link>
                    </Button>
                    {!hasAccount && (
                      <Button
                        asChild
                        className="bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        <Link href="/register">Sign Up</Link>
                      </Button>
                    )}
                  </>
                )}
              </>
            )
          )}
        </nav>

        {/* Mobile Navigation */}
        <div className="ml-auto md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">
                    Main navigation menu for the application.
                </SheetDescription>
              <nav className="flex flex-col gap-4 p-4">
                <div onClick={() => setIsMobileMenuOpen(false)}>
                    <Logo href={logoHref} />
                </div>
                {!isAuthPage && <MobileMainNavLinks />}

                {isClient && (
                  isLoggedIn ? (
                    <>
                      {!isAuthPage && !isAdmin && (
                        <Button variant="ghost" asChild className="justify-start" data-active={pathname === '/account'} onClick={() => setIsMobileMenuOpen(false)}>
                          <Link href="/account">Account</Link>
                        </Button>
                      )}
                      <Button variant="ghost" onClick={handleLogout} className="justify-start w-full">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                      </Button>
                    </>
                  ) : (
                    <>
                      {!isAuthPage && isGuest && (
                        <Button variant="ghost" onClick={handleExitGuest} className="justify-start w-full">
                          Exit
                        </Button>
                      )}
                      {!isAuthPage && !isGuest && (
                        <>
                          <Button variant="ghost" asChild className="justify-start" onClick={() => setIsMobileMenuOpen(false)}>
                            <Link href="/login">Login</Link>
                          </Button>
                          {!hasAccount && (
                            <Button
                              asChild
                              className="bg-accent text-accent-foreground hover:bg-accent/90"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              <Link href="/register">Sign Up</Link>                            
                            </Button>
                          )}
                        </>
                      )}
                    </>
                  )
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
