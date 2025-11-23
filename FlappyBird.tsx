'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';

interface Bird {
  y: number;
  velocity: number;
}

interface Pipe {
  x: number;
  gapY: number;
}

interface GameState {
  bird: Bird;
  pipes: Pipe[];
  score: number;
  gameOver: boolean;
  gameStarted: boolean;
}

interface FlappyBirdProps {
  onGameOver: (score: number) => void;
  onSaveScore: () => void;
  isSaving: boolean;
  saveResult: { success: boolean; message: string } | null;
  hasPendingScore: boolean;
  connected: boolean;
}

export default function FlappyBird({
  onGameOver,
  onSaveScore,
  isSaving,
  saveResult,
  hasPendingScore,
  connected,
}: FlappyBirdProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const gameStateRef = useRef<GameState>({
    bird: { y: 250, velocity: 0 },
    pipes: [],
    score: 0,
    gameOver: false,
    gameStarted: false,
  });
  
  const [gameState, setGameState] = useState<GameState>({
    bird: { y: 250, velocity: 0 },
    pipes: [],
    score: 0,
    gameOver: false,
    gameStarted: false,
  });

  const [highScore, setHighScore] = useState<number>(0);
  const [isSharing, setIsSharing] = useState<boolean>(false);

  const GRAVITY: number = 0.6;
  const JUMP_STRENGTH: number = -10;
  const PIPE_WIDTH: number = 60;
  const PIPE_GAP: number = 150;
  const PIPE_SPEED: number = 2;
  const BIRD_SIZE: number = 30;

  useEffect(() => {
    const savedHighScore = localStorage.getItem('flappyHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
  }, []);

  const jump = useCallback(() => {
    const currentState = gameStateRef.current;
    if (currentState.gameOver) return;
    
    if (!currentState.gameStarted) {
      const newState = {
        ...currentState,
        gameStarted: true,
        bird: { ...currentState.bird, velocity: JUMP_STRENGTH },
      };
      gameStateRef.current = newState;
      setGameState(newState);
    } else {
      const newState = {
        ...currentState,
        bird: { ...currentState.bird, velocity: JUMP_STRENGTH },
      };
      gameStateRef.current = newState;
      setGameState(newState);
    }

    sdk.haptics.impactOccurred('light').catch(() => {});
  }, [JUMP_STRENGTH]);

  const resetGame = useCallback(() => {
    const newState = {
      bird: { y: 250, velocity: 0 },
      pipes: [],
      score: 0,
      gameOver: false,
      gameStarted: false,
    };
    gameStateRef.current = newState;
    setGameState(newState);
  }, []);



  const shareScore = useCallback(async () => {
    if (isSharing) return;
    
    setIsSharing(true);
    try {
      const gameUrl = 'https://farcaster.xyz/miniapps/l-I6pOB0THqM/purplebird-farcaster';
      const castText = `I just scored ${gameState.score} points in FarBird! 🐦💜 Can you beat this score?\n\nPlay here: ${gameUrl}`;
      
      await sdk.actions.composeCast({
        text: castText,
      });

      sdk.haptics.notificationOccurred('success').catch(() => {});
    } catch (error) {
      console.error('Failed to share score:', error);
      sdk.haptics.notificationOccurred('error').catch(() => {});
    } finally {
      setIsSharing(false);
    }
  }, [gameState.score, isSharing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameCount = 0;

    const updateGame = () => {
      const currentState = gameStateRef.current;
      if (currentState.gameOver || !currentState.gameStarted) return;

      frameCount++;
      if (frameCount < 2) return;
      frameCount = 0;

      const newBird = {
        y: currentState.bird.y + currentState.bird.velocity,
        velocity: currentState.bird.velocity + GRAVITY,
      };

      if (newBird.y > canvas.height - BIRD_SIZE || newBird.y < 0) {
        if (currentState.score > highScore) {
          setHighScore(currentState.score);
          localStorage.setItem('flappyHighScore', currentState.score.toString());
        }
        sdk.haptics.notificationOccurred('error').catch(() => {});
        const newState = { ...currentState, gameOver: true };
        gameStateRef.current = newState;
        setGameState(newState);
        onGameOver(currentState.score);
        return;
      }

      let newPipes = [...currentState.pipes];
      let newScore = currentState.score;

      if (newPipes.length === 0 || newPipes[newPipes.length - 1].x < canvas.width - 200) {
        newPipes.push({
          x: canvas.width,
          gapY: Math.random() * (canvas.height - PIPE_GAP - 100) + 50,
        });
      }

      newPipes = newPipes.map(pipe => ({ ...pipe, x: pipe.x - PIPE_SPEED }));

      newPipes = newPipes.filter(pipe => pipe.x + PIPE_WIDTH >= 0);

      for (const pipe of newPipes) {
        if (
          pipe.x < canvas.width / 2 + BIRD_SIZE &&
          pipe.x + PIPE_WIDTH > canvas.width / 2 - BIRD_SIZE &&
          (newBird.y < pipe.gapY || newBird.y + BIRD_SIZE > pipe.gapY + PIPE_GAP)
        ) {
          if (currentState.score > highScore) {
            setHighScore(currentState.score);
            localStorage.setItem('flappyHighScore', currentState.score.toString());
          }
          sdk.haptics.notificationOccurred('error').catch(() => {});
          const newState = { ...currentState, gameOver: true };
          gameStateRef.current = newState;
          setGameState(newState);
          onGameOver(currentState.score);
          return;
        }

        if (pipe.x + PIPE_WIDTH < canvas.width / 2 && !pipe.x.toString().includes('.5')) {
          pipe.x = parseFloat(pipe.x + '.5');
          newScore++;
          sdk.haptics.selectionChanged().catch(() => {});
        }
      }

      const newState = {
        ...currentState,
        bird: newBird,
        pipes: newPipes,
        score: newScore,
      };
      gameStateRef.current = newState;
      setGameState(newState);
    };

    const render = () => {
      const currentState = gameStateRef.current;

      ctx.fillStyle = '#87CEEB';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#90EE90';
      ctx.fillRect(0, canvas.height - 50, canvas.width, 50);

      for (const pipe of currentState.pipes) {
        ctx.fillStyle = '#228B22';
        ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.gapY);
        ctx.fillRect(pipe.x, pipe.gapY + PIPE_GAP, PIPE_WIDTH, canvas.height);

        ctx.strokeStyle = '#1a5f1a';
        ctx.lineWidth = 3;
        ctx.strokeRect(pipe.x, 0, PIPE_WIDTH, pipe.gapY);
        ctx.strokeRect(pipe.x, pipe.gapY + PIPE_GAP, PIPE_WIDTH, canvas.height);
      }

      const birdX = canvas.width / 2 - BIRD_SIZE / 2;
      const birdY = currentState.bird.y;

      ctx.fillStyle = '#9333ea';
      ctx.beginPath();
      ctx.arc(birdX + BIRD_SIZE / 2, birdY + BIRD_SIZE / 2, BIRD_SIZE / 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#7c3aed';
      ctx.beginPath();
      ctx.arc(birdX + BIRD_SIZE / 2 - 5, birdY + BIRD_SIZE / 2, BIRD_SIZE / 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(birdX + BIRD_SIZE / 2 + 5, birdY + BIRD_SIZE / 2 - 5, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'black';
      ctx.beginPath();
      ctx.arc(birdX + BIRD_SIZE / 2 + 6, birdY + BIRD_SIZE / 2 - 5, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(birdX + BIRD_SIZE, birdY + BIRD_SIZE / 2);
      ctx.lineTo(birdX + BIRD_SIZE + 10, birdY + BIRD_SIZE / 2 - 5);
      ctx.lineTo(birdX + BIRD_SIZE + 10, birdY + BIRD_SIZE / 2 + 5);
      ctx.closePath();
      ctx.fill();
    };

    const gameLoop = () => {
      updateGame();
      render();
      animationRef.current = requestAnimationFrame(gameLoop);
    };

    animationRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [highScore, GRAVITY, PIPE_WIDTH, PIPE_GAP, PIPE_SPEED, BIRD_SIZE]);

  useEffect(() => {
    sdk.actions.ready();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-sky-400 to-sky-300 p-4 pt-16 md:pt-4">
      <div className="w-full max-w-md">
        <div className="mb-4 text-center">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg mb-2">
            FarBird 🐦💜
          </h1>
          <div className="flex justify-center gap-4 text-white text-lg font-semibold">
            <div className="bg-purple-600 px-4 py-2 rounded-lg shadow-lg">
              Score: {gameState.score}
            </div>
            <div className="bg-purple-800 px-4 py-2 rounded-lg shadow-lg">
              Best: {highScore}
            </div>
          </div>
        </div>

        <div 
          className="relative bg-white rounded-xl shadow-2xl overflow-hidden cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!gameState.gameOver) {
              jump();
            }
          }}
          onTouchEnd={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!gameState.gameOver) {
              jump();
            }
          }}
          style={{ touchAction: 'none', userSelect: 'none', WebkitTapHighlightColor: 'transparent' }}
        >
          <canvas
            ref={canvasRef}
            width={400}
            height={500}
            className="w-full cursor-pointer select-none"
            style={{ touchAction: 'none' }}
          />

          {!gameState.gameStarted && !gameState.gameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 pointer-events-none">
              <div className="text-center text-white">
                <p className="text-3xl font-bold mb-4">👆 Tap to Start!</p>
                <p className="text-lg">Tap anywhere to fly</p>
              </div>
            </div>
          )}

          {gameState.gameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-70">
              <div 
                className="text-center text-white p-6 bg-purple-900 rounded-xl max-w-xs mx-4"
                onClick={(e) => e.stopPropagation()}
                onTouchEnd={(e) => e.stopPropagation()}
              >
                <h2 className="text-3xl font-bold mb-2">Game Over!</h2>
                <p className="text-xl mb-1">Score: {gameState.score}</p>
                <p className="text-lg mb-4">High Score: {highScore}</p>
                
                {saveResult && (
                  <div className={`mb-3 p-2 rounded text-sm ${
                    saveResult.success ? 'bg-green-600' : 'bg-red-600'
                  }`}>
                    {saveResult.message}
                  </div>
                )}
                
                <div className="space-y-2">
                  {connected && hasPendingScore && (
                    <button
                      onTouchEnd={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onSaveScore();
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onSaveScore();
                      }}
                      disabled={isSaving}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed active:bg-green-800"
                      style={{ WebkitTapHighlightColor: 'transparent' }}
                    >
                      {isSaving ? '⏳ Confirming Transaction...' : '💾 Save Score (Gas Only - FREE)'}
                    </button>
                  )}
                  
                  {!connected && (
                    <div className="mb-2 p-2 bg-yellow-600 rounded text-sm">
                      ⏳ Connecting to leaderboard...
                    </div>
                  )}
                  
                  {connected && !hasPendingScore && gameState.score > 0 && (
                    <div className="mb-2 p-2 bg-blue-600 rounded text-sm">
                      ℹ️ Score already saved or not a high score
                    </div>
                  )}
                  
                  <button
                    onTouchEnd={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      resetGame();
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      resetGame();
                    }}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors active:bg-purple-800"
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                  >
                    Play Again
                  </button>
                  <button
                    onTouchEnd={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      shareScore();
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      shareScore();
                    }}
                    disabled={isSharing}
                    className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed active:bg-purple-700"
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                  >
                    {isSharing ? 'Sharing...' : 'Share on Farcaster 🎯'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 bg-white bg-opacity-90 rounded-lg p-4 shadow-lg md:hidden">
          <p className="text-center text-gray-700 text-sm font-semibold">
            🎮 Tap anywhere on screen to fly!
          </p>
        </div>

        <div className="mt-4 bg-white bg-opacity-90 rounded-lg p-4 shadow-lg hidden md:block">
          <p className="text-center text-gray-700 text-sm font-semibold">
            🖱️ Click anywhere on screen to fly!
          </p>
        </div>
      </div>
    </div>
  );
}
