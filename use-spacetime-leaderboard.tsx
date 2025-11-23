'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import type { Identity } from 'spacetimedb';
import * as moduleBindings from '../spacetime_module_bindings';

type DbConnection = moduleBindings.DbConnection;
type EventContext = moduleBindings.EventContext;
type ErrorContext = moduleBindings.ErrorContext;
type FarbirdScore = moduleBindings.FarbirdScore;

export function useSpacetimeLeaderboard() {
  const [connected, setConnected] = useState<boolean>(false);
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [scores, setScores] = useState<ReadonlyMap<string, FarbirdScore>>(new Map());
  const connectionRef = useRef<DbConnection | null>(null);

  // Function to save score to SpacetimeDB
  const saveScore = useCallback((walletAddress: string, username: string, score: number) => {
    if (!connectionRef.current || !connected) {
      console.error('Cannot save score: Not connected to SpacetimeDB');
      return;
    }
    console.log('📝 Calling SpacetimeDB saveScore reducer:', { walletAddress, username, score });
    connectionRef.current.reducers.saveScore(walletAddress, username, score);
  }, [connected]);

  useEffect(() => {
    const dbHost = 'wss://maincloud.spacetimedb.com';
    const dbName = process.env.NEXT_PUBLIC_SPACETIME_MODULE_NAME || 'farbird-leaderboard';

    console.log('🔌 Connecting to SpacetimeDB:', { dbHost, dbName });

    const onConnect = (connection: DbConnection, id: Identity, _token: string) => {
      console.log('✅ Connected to SpacetimeDB');
      connectionRef.current = connection;
      setIdentity(id);
      setConnected(true);

      // Subscribe to the leaderboard table
      connection
        .subscriptionBuilder()
        .onApplied(() => {
          console.log('📊 Subscription applied - loading initial scores');
          // Load initial scores
          const initialScores = new Map<string, FarbirdScore>();
          for (const score of connection.db.farbirdScore.iter()) {
            initialScores.set(score.walletAddress, score);
          }
          console.log(`✅ Loaded ${initialScores.size} initial scores`);
          setScores(initialScores);
        })
        .onError((error: Error) => {
          console.error('❌ Subscription error:', error);
        })
        .subscribe(['SELECT * FROM farbird_score']);

      // Register real-time callbacks
      connection.db.farbirdScore.onInsert((_ctx: EventContext | undefined, row: FarbirdScore) => {
        console.log('➕ New score inserted:', row);
        setScores((prev) => new Map(prev).set(row.walletAddress, row));
      });

      connection.db.farbirdScore.onUpdate((_ctx: EventContext | undefined, _old: FarbirdScore, row: FarbirdScore) => {
        console.log('🔄 Score updated:', row);
        setScores((prev) => new Map(prev).set(row.walletAddress, row));
      });

      connection.db.farbirdScore.onDelete((_ctx: EventContext, row: FarbirdScore) => {
        console.log('➖ Score deleted:', row);
        setScores((prev) => {
          const newMap = new Map(prev);
          newMap.delete(row.walletAddress);
          return newMap;
        });
      });
    };

    const onDisconnect = (_ctx: ErrorContext, reason?: Error | null) => {
      console.log('❌ Disconnected from SpacetimeDB:', reason?.message || 'Unknown reason');
      connectionRef.current = null;
      setIdentity(null);
      setConnected(false);
    };

    moduleBindings.DbConnection.builder()
      .withUri(dbHost)
      .withModuleName(dbName)
      .onConnect(onConnect)
      .onDisconnect(onDisconnect)
      .build();
  }, []);

  return {
    connected,
    identity,
    scores,
    saveScore,
  };
}
