
'use client'

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { FormEvent } from "react"
import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function LoginPage() {
  const router = useRouter();
  const [userType, setUserType] = useState("user");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElements = event.currentTarget.elements as typeof event.currentTarget.elements & {
      email: { value: string };
    };
    const email = formElements.email.value;

    // In a real application, you would handle the login logic here.
    // For this prototype, we'll set a flag in localStorage and redirect.
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('hasAccount', 'true');
    localStorage.removeItem('isGuest');
    // If no user name is set (e.g. first time login without register), set a default.
    if (!localStorage.getItem('userName')) {
      localStorage.setItem('userName', 'Jane Doe');
    }
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userType', userType);

    if (userType === 'admin') {
      router.push('/admin/dashboard');
    } else {
      router.push('/');
    }
  }
  
  const handleGuestContinue = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.setItem('isGuest', 'true');
    router.push('/');
  };

  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-200px)] py-12">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="user-type">User Type</Label>
                <Select value={userType} onValueChange={setUserType}>
                    <SelectTrigger id="user-type">
                        <SelectValue placeholder="Select user type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="user">User</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link href="/forgot-password" className="ml-auto inline-block text-sm underline">
                    Forgot your password?
                  </Link>
                </div>
                <Input id="password" type="password" required />
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
              <Button variant="secondary" className="w-full" type="button" onClick={handleGuestContinue}>
                Continue as Guest
              </Button>
            </div>
          </form>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
