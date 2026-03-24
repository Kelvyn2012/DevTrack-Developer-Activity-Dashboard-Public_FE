'use client';

import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { motion } from 'framer-motion';

export default function PublicProfilePage() {
  const params = useParams();
  const username = params.username as string;

  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
        <Card className="w-[500px] border-border/50 shadow-xl">
          <CardHeader className="text-center pt-8">
            <Avatar className="h-24 w-24 mx-auto mb-4 shadow-md">
              <AvatarFallback className="text-2xl">{username?.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <CardTitle className="text-3xl font-bold">{username}</CardTitle>
            <CardDescription className="mt-2 text-md">Public Developer Profile</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4 text-muted-foreground pb-8">
            <p>Public profiles are currently under construction.</p>
            <p>Check back later to see {username}&#39;s activity!</p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
