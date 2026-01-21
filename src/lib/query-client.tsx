'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        gcTime: 5 * 60 * 1000,
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined = undefined;

function getQueryClient() {
  if (typeof window === 'undefined') {
    return makeQueryClient();
  } else {
    if (!browserQueryClient) browserQueryClient = makeQueryClient();
    return browserQueryClient;
  }
}

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => getQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

export const queryKeys = {
  user: ['user'] as const,
  words: ['words'] as const,
  word: (id: string) => ['word', id] as const,
  repetitions: (userId: string | number) => ['repetitions', userId] as const,
  repetitionsStats: (userId: string | number) => ['repetitions', userId, 'stats'] as const,
  repetition: (userId: string | number, repId: string) => ['repetitions', userId, repId] as const,
  flashcardsSession: (userId: string | number) => ['flashcards', userId, 'session'] as const,
  flashcardsSessions: (userId: string | number) => ['flashcards', userId, 'sessions'] as const,
  flashcardsSessionDetails: (userId: string | number, sessionId: string) => 
    ['flashcards', userId, 'sessions', sessionId] as const,
  quizSession: (userId: string | number) => ['quizzes', userId, 'session'] as const,
  quizSessions: (userId: string | number) => ['quizzes', userId, 'sessions'] as const,
  quizSessionDetails: (userId: string | number, sessionId: string) => 
    ['quizzes', userId, 'sessions', sessionId] as const,
  dashboardStats: (userId: string | number) => ['dashboard', userId, 'stats'] as const,
} as const;
