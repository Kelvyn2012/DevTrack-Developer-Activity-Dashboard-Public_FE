'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/store/useAuthStore';
import api from '@/lib/api';

function LoginContent() {
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  useEffect(() => {
    const code = searchParams.get('code');
    if (code) {
      setLoading(true);
      api.get(`/auth/github/callback?code=${code}`)
        .then((res) => {
          login(res.data.user, res.data.token);
          router.push('/dashboard');
        })
        .catch((err) => {
          console.error('Login failed', err);
          setLoading(false);
        });
    }
  }, [searchParams, login, router]);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await api.get('/auth/github/login');
      window.location.href = res.data.url;
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="w-[400px] border-border/50 bg-card/50 backdrop-blur-sm shadow-xl">
          <CardHeader className="text-center pb-8 pt-8">
            <CardTitle className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              DevTrack
            </CardTitle>
            <CardDescription className="text-md mt-2">
              Your Premium Activity Dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-8">
            <Button 
              className="w-full h-12 text-md gap-3 bg-primary hover:bg-primary/90 transition-all shadow-md hover:shadow-lg" 
              onClick={handleLogin} 
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <FaGithub className="h-5 w-5" />
              )}
              {loading ? 'Authenticating with GitHub...' : 'Continue with GitHub'}
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>}>
      <LoginContent />
    </Suspense>
  );
}
