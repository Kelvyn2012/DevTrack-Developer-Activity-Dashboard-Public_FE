'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { Loader2, Calendar as CalendarIcon } from 'lucide-react';
import { motion } from 'framer-motion';

import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function DevLogPage() {
  const queryClient = useQueryClient();
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [content, setContent] = useState('');

  const { data: logs, isLoading } = useQuery({
    queryKey: ['devlogs'],
    queryFn: async () => {
      const res = await api.get('/devlogs');
      return res.data;
    },
  });

  const mutation = useMutation({
    mutationFn: async (newLog: { date: string; content: string }) => {
      return api.post('/devlogs', newLog);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['devlogs'] });
      setContent('');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    mutation.mutate({ date, content });
  };

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Daily Dev Logs</h2>
        <p className="text-muted-foreground mt-1">Track your daily progress and learnings.</p>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle>Write a Log</CardTitle>
          <CardDescription>What did you accomplish today?</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-4">
              <div className="space-y-2 flex-1 max-w-[200px]">
                <Label htmlFor="date">Date</Label>
                <div className="relative">
                  <Input 
                    id="date" 
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)} 
                    className="pl-3"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <textarea 
                id="content"
                rows={4}
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="I successfully implemented the authentication flow..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <Button type="submit" disabled={mutation.isPending || !content.trim()}>
              {mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Dev Log
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold tracking-tight">Recent Logs</h3>
        {isLoading ? (
          <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
        ) : (
          <div className="space-y-4">
            {(!logs || logs.length === 0) && (
              <p className="text-muted-foreground">No logs found. Start writing your first!</p>
            )}
            {logs?.map((log: any, idx: number) => (
              <motion.div 
                key={log.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="border-border/50 shadow-sm">
                  <CardHeader className="py-4">
                    <CardTitle className="text-md flex items-center gap-2">
                      <CalendarIcon className="h-4 w-4 text-primary" />
                      {format(new Date(log.date), 'MMMM d, yyyy')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="whitespace-pre-wrap text-sm text-foreground/90">
                    {log.content}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
