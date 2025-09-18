import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils";
import { Crown } from 'lucide-react';

const dailyToppers = [
  { rank: 1, name: "Liam Thompson", amount: 500.00 },
  { rank: 2, name: "Olivia Martinez", amount: 350.00 },
  { rank: 3, name: "Noah Williams", amount: 250.00 },
  { rank: 4, name: "Emma Brown", amount: 150.00 },
  { rank: 5, name: "James Jones", amount: 100.00 },
];

function getInitials(name: string) {
    const names = name.split(' ');
    if (names.length > 1) {
        return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
}

export default function ToppersPage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline sm:text-5xl">
          Today's Top Supporters
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A huge thank you to our most generous donors of the day!
        </p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="h-6 w-6 text-primary" />
            Daily Leaderboard
          </CardTitle>
          <CardDescription>Updated daily. Your generosity inspires us all.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {dailyToppers.map((topper) => (
            <div key={topper.rank} className={cn(
              "flex items-center gap-4 p-4 rounded-lg",
              topper.rank === 1 && "bg-muted",
            )}>
              <div className="flex items-center justify-center font-bold text-lg w-10 text-muted-foreground">
                {topper.rank === 1 ? (
                    <Crown className="h-6 w-6 text-primary" />
                ) : (
                    `#${topper.rank}`
                )}
              </div>
              <Avatar>
                <AvatarFallback>{getInitials(topper.name)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 font-medium">{topper.name}</div>
              <div className="font-semibold text-lg text-primary">₹{topper.amount.toFixed(2)}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
