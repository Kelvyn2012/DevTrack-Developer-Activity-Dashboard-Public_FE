'use client';

import { useQuery } from '@tanstack/react-query';
import { Activity, GitCommit, BookText, Star } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const res = await api.get('/dashboard/stats');
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div className="p-8 space-y-6">
        <Skeleton className="h-10 w-48" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full" />)}
        </div>
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  if (error) {
    return <div className="p-8 text-destructive">Failed to load dashboard data.</div>;
  }

  const activityData = data?.activities?.slice(0, 7).map((a: any) => ({
    date: new Date(a.timestamp).toLocaleDateString(),
    commits: a.count,
  })).reverse() || [];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground mt-1">Overview of your developer activity.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Repositories" value={data?.total_repos} icon={<BookText className="h-4 w-4 text-muted-foreground" />} />
        <StatsCard title="Recent Commits" value={data?.total_commits} icon={<GitCommit className="h-4 w-4 text-muted-foreground" />} />
        <StatsCard title="Total Stars" value={data?.repositories?.reduce((acc: number, r: any) => acc + r.stars, 0) || 0} icon={<Star className="h-4 w-4 text-muted-foreground" />} />
        <StatsCard title="Active Days" value={activityData.length} icon={<Activity className="h-4 w-4 text-muted-foreground" />} />
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        <Card className="md:col-span-4 border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle>Activity Overview</CardTitle>
            <CardDescription>Your commit activity over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <XAxis dataKey="date" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                <Tooltip cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a' }} />
                <Bar dataKey="commits" fill="currentColor" radius={[4, 4, 0, 0]} className="fill-primary" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="md:col-span-3 border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle>Top Repositories</CardTitle>
            <CardDescription>Your most starred repositories.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {data?.repositories?.slice(0, 5).map((repo: any) => (
                <div key={repo.id} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{repo.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{repo.language || 'Unknown'}</p>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    {repo.stars}
                  </div>
                </div>
              ))}
              {(!data?.repositories || data.repositories.length === 0) && (
                <p className="text-sm text-muted-foreground">No repositories found.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatsCard({ title, value, icon }: { title: string, value: string | number, icon: React.ReactNode }) {
  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}
