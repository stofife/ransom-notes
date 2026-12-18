import React, { useEffect, useRef, useState } from 'react';
import { LogOut, Trophy, Volume2, VolumeX, Wifi } from 'lucide-react';
import { ClientGameState, GameSettings, PlacedMagnet } from './types/game';
import { HostEngine } from './network/hostEngine';
import { GuestClient } from './network/guestClient';
import {
  getOrCreatePlayerId,
  getSavedPlayerColor,
  getSavedPlayerName,
  savePlayerColor,
  savePlayerName,
} from './network/peerConfig';
import { RansomLogo } from './components/RansomLogo';
import { LandingScreen } from './components/LandingScreen';
import { LobbyScreen } from './components/LobbyScreen';
import { BuildScreen } from './components/BuildScreen';
import { JudgeScreen } from './components/JudgeScreen';
import { GameOverScreen } from './components/GameOverScreen';
import { SoloSandbox } from './components/SoloSandbox';
import { sfx } from './utils/sounds';

type AppMode = 'landing' | 'host' | 'guest' | 'sandbox';

export const App: React.FC = () => {
  const [playerId] = useState<string>(() => getOrCreatePlayerId());
  const [initialName] = useState<string>(() => getSavedPlayerName());
  const [initialRoomCode] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  });

  const [mode, setMode] = useState<AppMode>('landing');
  const [gameState, setGameState] = useState<ClientGameState | null>(null);
  const [clockOffsetMs, setClockOffsetMs] = useState<number>(0);
  const [connecting, setConnecting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [muted, setMuted] = useState<boolean>(() => sfx.isMuted());

  const hostRef = useRef<HostEngine | null>(null);
  const guestRef = useRef<GuestClient | null>(null);
  const prevPhaseRef = useRef<string | null>(null);

  const cleanupNetwork = () => {
    if (hostRef.current) {
      hostRef.current.destroy();
      hostRef.current = null;
    }
    if (guestRef.current) {
      guestRef.current.destroy();
      guestRef.current = null;
    }
  };

  useEffect(() => {
    return () => cleanupNetwork();
  }, []);

  useEffect(() => {
    if (!gameState) return;
    const prev = prevPhaseRef.current;
    if (prev && prev !== gameState.phase) {
      if (gameState.phase === 'BUILD' || gameState.phase === 'VOTE') {
        sfx.playCardFlip();
      } else if (gameState.phase === 'ROUND_RESULT') {
        sfx.playWinnerFanfare();
      }
    }
    prevPhaseRef.current = gameState.phase;
  }, [gameState?.phase]);

  const handleStateUpdate = (nextState: ClientGameState) => {
    setGameState(nextState);
    setClockOffsetMs(nextState.hostNow - Date.now());
  };

  const handleHostRoom = (name: string) => {
    cleanupNetwork();
    savePlayerName(name);
    setErrorMessage(null);
    setConnecting(true);

    const engine = new HostEngine(
      playerId,
      name,
      {
        onStateChange: (st) => {
          handleStateUpdate(st);
        },
        onStatusChange: (status, message) => {
          if (status === 'open') {
            setConnecting(false);
            setMode('host');
          } else if (status === 'error') {
            setConnecting(false);
            setErrorMessage(message || 'Failed to open WebRTC room.');
            setMode('landing');
            setGameState(null);
            cleanupNetwork();
          }
        },
      },
      getSavedPlayerColor()
    );
    hostRef.current = engine;
    engine.start();
  };

  const handleJoinRoom = (name: string, roomCode: string) => {
    cleanupNetwork();
    savePlayerName(name);
    setErrorMessage(null);
    setConnecting(true);

    const client = new GuestClient(
      playerId,
      name,
      roomCode,
      {
        onStateChange: (st) => {
          handleStateUpdate(st);
          setConnecting(false);
          setMode('guest');
        },
        onStatusChange: (status, message) => {
          if (status === 'error' || status === 'kicked' || status === 'closed') {
            setConnecting(false);
            setErrorMessage(message || 'Disconnected from room.');
            setMode('landing');
            setGameState(null);
            cleanupNetwork();
          }
        },
      },
      getSavedPlayerColor()
    );
    guestRef.current = client;
    client.connect();
  };

  const handleLeave = () => {
    cleanupNetwork();
    setGameState(null);
    setConnecting(false);
    setErrorMessage(null);
    setMode('landing');
    prevPhaseRef.current = null;
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const toggleMute = () => {
    const next = !muted;
    sfx.setMuted(next);
    setMuted(next);
  };

  const actions = {
    updateSettings: (partial: Partial<GameSettings>) => hostRef.current?.updateSettings(partial),
    kickPlayer: (id: string) => hostRef.current?.kickPlayer(id),
    startGame: () => hostRef.current?.startGame(),
    returnToLobby: () => hostRef.current?.returnToLobby(),
    hostEndVoting: () => hostRef.current?.hostEndVoting(),
    setPlayerColor: (color: string) => {
      savePlayerColor(color);
      if (mode === 'host') hostRef.current?.setPlayerColor(playerId, color);
      else guestRef.current?.setColor(color);
    },
    updateTray: (magnets: PlacedMagnet[]) => {
      if (mode === 'host') hostRef.current?.updateTray(playerId, magnets);
      else guestRef.current?.updateTray(magnets);
    },
    lockIn: (locked: boolean, magnets: PlacedMagnet[]) => {
      if (mode === 'host') hostRef.current?.setLockIn(playerId, locked, magnets);
      else guestRef.current?.setLockIn(locked, magnets);
    },
    rerollPool: () => {
      if (mode === 'host') hostRef.current?.rerollPool(playerId);
      else guestRef.current?.rerollPool();
    },
    castVote: (submissionId: string) => {
      if (mode === 'host') hostRef.current?.castVote(playerId, submissionId);
      else guestRef.current?.castVote(submissionId);
    },
    judgeReveal: (subId: string) => {
      if (mode === 'host') hostRef.current?.judgeReveal(playerId, subId);
      else guestRef.current?.judgeReveal(subId);
    },
    judgeRevealAll: () => {
      if (mode === 'host') hostRef.current?.judgeRevealAll(playerId);
      else guestRef.current?.judgeRevealAll();
    },
    judgeFocus: (subId: string | null) => {
      if (mode === 'host') hostRef.current?.judgeFocus(playerId, subId);
      else guestRef.current?.judgeFocus(subId);
    },
    judgePickWinner: (subId: string) => {
      if (mode === 'host') hostRef.current?.judgePickWinner(playerId, subId);
      else guestRef.current?.judgePickWinner(subId);
    },
    redrawPrompt: () => {
      if (mode === 'host') hostRef.current?.redrawPrompt(playerId);
      else guestRef.current?.judgeRedrawPrompt();
    },
    endTimer: () => {
      if (mode === 'host') hostRef.current?.endTimer(playerId);
      else guestRef.current?.judgeEndTimer();
    },
    nextRound: () => {
      if (mode === 'host') hostRef.current?.nextRound(playerId);
      else guestRef.current?.nextRound();
    },
  };

  return (
    <div className="app-shell">
      {mode !== 'landing' && (
        <header className="top-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <RansomLogo compact />
            {gameState && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontFamily: 'var(--font-typewriter)',
                  fontSize: '0.88rem',
                  padding: '0.24rem 0.6rem',
                  borderRadius: '8px',
                  background: 'rgba(16, 185, 129, 0.14)',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                  color: '#6ee7b7',
                }}
              >
                <Wifi size={13} /> {gameState.roomCode}
              </span>
            )}
            {mode === 'sandbox' && (
              <span
                style={{
                  fontSize: '0.8rem',
                  padding: '0.2rem 0.6rem',
                  borderRadius: '999px',
                  background: 'rgba(251, 191, 36, 0.16)',
                  color: '#fcd34d',
                  fontWeight: 700,
                }}
              >
                Solo Sandbox
              </span>
            )}
          </div>

          {gameState && gameState.phase !== 'LOBBY' && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                flexWrap: 'wrap',
              }}
            >
              {gameState.players.map((p) => (
                <div
                  key={p.id}
                  className="player-chip"
                  style={{
                    padding: '0.25rem 0.58rem',
                    fontSize: '0.8rem',
                    opacity: p.connected ? 1 : 0.45,
                    borderColor:
                      p.id === gameState.judgeId
                        ? 'rgba(251, 191, 36, 0.65)'
                        : undefined,
                  }}
                >
                  <span className="player-dot" style={{ background: p.color }} />
                  <span style={{ fontWeight: p.id === playerId ? 700 : 500 }}>{p.name}</span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.18rem',
                      color: '#fcd34d',
                      fontWeight: 700,
                    }}
                  >
                    <Trophy size={11} /> {p.score}/{gameState.settings.pointsToWin}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={toggleMute}
              title={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            >
              {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleLeave}
              title="Leave game"
            >
              <LogOut size={15} /> Leave
            </button>
          </div>
        </header>
      )}

      {mode === 'landing' && (
        <LandingScreen
          initialName={initialName}
          initialRoomCode={initialRoomCode}
          connecting={connecting}
          errorMessage={errorMessage}
          onHostRoom={handleHostRoom}
          onJoinRoom={handleJoinRoom}
          onStartSandbox={() => setMode('sandbox')}
        />
      )}

      {mode === 'sandbox' && <SoloSandbox />}

      {(mode === 'host' || mode === 'guest') && gameState && (
        <>
          {gameState.phase === 'LOBBY' && (
            <LobbyScreen
              state={gameState}
              myPlayerId={playerId}
              isHost={mode === 'host'}
              onUpdateSettings={actions.updateSettings}
              onStartGame={actions.startGame}
              onKickPlayer={actions.kickPlayer}
              onChangeColor={actions.setPlayerColor}
            />
          )}

          {gameState.phase === 'BUILD' && (
            <BuildScreen
              state={gameState}
              myPlayerId={playerId}
              isHost={mode === 'host'}
              clockOffsetMs={clockOffsetMs}
              onUpdateTray={actions.updateTray}
              onLockIn={actions.lockIn}
              onRerollPool={actions.rerollPool}
              onRedrawPrompt={actions.redrawPrompt}
              onEndTimer={actions.endTimer}
            />
          )}

          {(gameState.phase === 'REVEAL_AND_JUDGE' ||
            gameState.phase === 'VOTE' ||
            gameState.phase === 'ROUND_RESULT') && (
            <JudgeScreen
              state={gameState}
              myPlayerId={playerId}
              isHost={mode === 'host'}
              onCastVote={actions.castVote}
              onHostEndVoting={actions.hostEndVoting}
              onReveal={actions.judgeReveal}
              onRevealAll={actions.judgeRevealAll}
              onFocus={actions.judgeFocus}
              onPickWinner={actions.judgePickWinner}
              onNextRound={actions.nextRound}
            />
          )}

          {gameState.phase === 'GAME_OVER' && (
            <GameOverScreen
              state={gameState}
              isHost={mode === 'host'}
              onPlayAgain={actions.startGame}
              onBackToLobby={actions.returnToLobby}
            />
          )}
        </>
      )}
    </div>
  );
};

export default App;
