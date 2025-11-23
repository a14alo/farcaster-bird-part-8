'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trophy, Medal, Award } from 'lucide-react';
import type { FarbirdScore } from '../spacetime_module_bindings';

interface LeaderboardProps {
  scores: ReadonlyMap<string, FarbirdScore>;
  currentWallet?: string;
}

export function Leaderboard({ scores, currentWallet }: LeaderboardProps): JSX.Element {
  const topScores = useMemo(() => {
    return Array.from(scores.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 50);
  }, [scores]);

  const getRankIcon = (index: number): JSX.Element | null => {
    if (index === 0) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (index === 1) return <Medal className="w-5 h-5 text-gray-400" />;
    if (index === 2) return <Award className="w-5 h-5 text-amber-600" />;
    return null;
  };

  const getRankBadgeColor = (index: number): string => {
    if (index === 0) return 'bg-yellow-500 text-white';
    if (index === 1) return 'bg-gray-400 text-white';
    if (index === 2) return 'bg-amber-600 text-white';
    return 'bg-purple-100 text-purple-700';
  };

  const shortenAddress = (address: string): string => {
    if (address.length <= 10) return address;
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl">
      <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-t-lg">
        <CardTitle className="text-2xl font-bold text-center flex items-center justify-center gap-2">
          <Trophy className="w-6 h-6" />
          Global Leaderboard
        </CardTitle>
        <p className="text-center text-purple-100 text-sm mt-2">
          🟢 Live • Top 50 Players
        </p>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[500px]">
          {topScores.length === 0 ? (
            <div className="text-center py-12 px-4">
              <p className="text-gray-500 text-lg mb-2">No scores yet! 🎮</p>
              <p className="text-gray-400 text-sm">Be the first to set a score!</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {topScores.map((entry, index) => (
                <div
                  key={`${entry.walletAddress}-${entry.score}-${index}`}
                  className={`flex items-center gap-4 p-4 hover:bg-purple-50 transition-colors ${
                    index < 3 ? 'bg-gradient-to-r from-purple-50 to-transparent' : ''
                  } ${
                    currentWallet && entry.walletAddress.toLowerCase() === currentWallet.toLowerCase()
                      ? 'bg-purple-100 border-l-4 border-purple-600'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-center w-12 flex-shrink-0">
                    {getRankIcon(index) || (
                      <Badge className={getRankBadgeColor(index)}>
                        #{index + 1}
                      </Badge>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900 truncate">
                        {entry.username}
                      </p>
                      {index < 3 && (
                        <span className="text-xs">
                          {index === 0 ? '👑' : index === 1 ? '🥈' : '🥉'}
                        </span>
                      )}
                      {currentWallet && entry.walletAddress.toLowerCase() === currentWallet.toLowerCase() && (
                        <span className="text-xs bg-purple-600 text-white px-2 py-0.5 rounded-full">
                          You
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 font-mono">
                      {shortenAddress(entry.walletAddress)}
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className="text-2xl font-bold text-purple-700">
                      {entry.score}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
