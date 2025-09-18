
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

export default function RegisterPage() {
  const router = useRouter()
  const [userType, setUserType] = useState("user");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // In a real application, you would handle the registration logic here.
    // For this prototype, we'll set a flag in localStorage and redirect.
    const formElements = event.currentTarget.elements as typeof event.currentTarget.elements & {
      'full-name': { value: string };
      'phone': { value: string };
      'email': { value: string };
    };
    const fullName = formElements['full-name'].value;
    const phone = formElements['phone'].value;
    const email = formElements['email'].value;

    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('hasAccount', 'true');
    localStorage.removeItem('isGuest');
    localStorage.setItem('userName', fullName || 'User');
    localStorage.setItem('userEmail', email || '');
    localStorage.setItem('userPhone', phone || '');
    localStorage.setItem('userType', userType);
    
    if (userType === 'admin') {
      router.push('/admin/dashboard');
    } else {
      router.push('/');
    }
  }

  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-200px)] py-12">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader>
          <CardTitle className="text-2xl">Sign Up</CardTitle>
          <CardDescription>
            Enter your information to create an account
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
                  <Label htmlFor="full-name">Full name</Label>
                  <Input id="full-name" placeholder="Jane Doe" required />
              </div>
              <div className="grid gap-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+1 (555) 555-5555" />
              </div>
              <div className="grid gap-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="123 Main St, Anytown, USA" />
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
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required/>
              </div>
              <Button type="submit" className="w-full">
                Create an account
              </Button>
            </div>
          </form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline">
              Login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
