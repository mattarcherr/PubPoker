import './App.css'
import {useEffect, useState} from "react";
import LandingPage from "./pages/LandingPage.tsx";
import {connection} from "./signalR.ts";
import JoinPage from "./pages/JoinPage.tsx";
import GamePage from "./pages/GamePage.tsx"
import type {GameState} from "./types.ts";

// Colours for later
// #1B4D3E - Brunswick Green
// #601010 - Rustic Maroon Red
// #09663A - Citrus green
// #1A1A1A - Dark Charcoal
// #4A4A4A - Deep Grey
// #102A45 - Rurikon Blue
// #D4AF37 - Metallic Gold
// #1B4D3E - Brunswick Green

type Menu = 'landing' | 'create' | 'join';

function useGame() {
    const [gameState, setGameState] = useState<GameState | null>(null)

    useEffect(() => {
        connection.on('GameUpdated', setGameState)
        return () => connection.off('GameUpdated', setGameState)
    }, [])

    return {
        gameState,
        createGame: (name: string) =>
            connection.invoke('CreateGame', name).catch(err => alert(err.message)),
        joinGame: (code: string, name: string) =>
            connection.invoke('JoinGame', code, name).catch(err => alert(err.message)),
        leaveGame: () =>
            connection.invoke('LeaveGame').catch(err => alert(err.message)),
    }
}

function App() {
    const { gameState, createGame, joinGame, leaveGame } = useGame()
    const [menu, setMenu] = useState<Menu>('landing')
    
    if (gameState)
        return <GamePage gameState={gameState} leaveGame={leaveGame} />
    
    switch (menu) {
        case 'landing': return (
            <LandingPage 
                onCreate={() => setMenu('create')} 
                onJoin={() => setMenu('join')} 
            />
        )
        case 'create': return (
            <>
                <h1>Create Game Menu</h1>
                <button onClick={() => createGame("OP")}>Create Game</button>
                <button onClick={() => setMenu('landing')}>Landing</button>
                <button onClick={() => connection.invoke("GroupMessage", "1A2B", "Test123")} >Group Message</button>
            </>
        )
        case 'join': return (
            <JoinPage
                onJoin={joinGame}
                onBack={() => setMenu('landing')}
            />
        )
    }
}

export default App
