import './App.css'
import {useEffect, useState} from "react";
import LandingPage from "./pages/LandingPage.tsx";
import {connection} from "./signalR.ts";
import LobbyPage from "./pages/LobbyPage.tsx";
import JoinPage from "./pages/JoinPage.tsx";
import SettleUpPage from "./pages/SettleUpPage.tsx";
import TablePage from "./pages/TablePage.tsx";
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
    
    // If table is null then pages are manged by the menu state.
    // Otherwise, it's manged server side with SignalIR
    // if (gameState)
    //     switch (gameState.phase)
    //     {
    //         case 'lobby': return <LobbyPage players={gameState.players}/>
    //         case 'table': return <></>
    //         case 'settle-up': return <></>
    //     }
    if (gameState)
        return ( // The table is always visible but inert when either two menus phases are selected
            <>
                <TablePage gameState={gameState} inert={gameState.phase !== 'table'} leaveGame={leaveGame}/>

                {gameState.phase === 'lobby' && <LobbyPage players={gameState.players} />}
                {gameState.phase === 'settle-up' && <SettleUpPage gameState={gameState} />}
            </>
        )
    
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
