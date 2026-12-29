import TablePage from "../pages/TablePage.tsx";
import LobbyPage from "../pages/LobbyPage.tsx";
import SettleUpPage from "../pages/SettleUpPage.tsx";
import type {GameState} from "../types.ts";

type Props = {
    gameState: GameState
    leaveGame: () => Promise<void>
}

function GamePage({ gameState, leaveGame }: Props) {
    return (
        <>
            <TablePage gameState={gameState} inert={gameState.phase !== 'table'} leaveGame={leaveGame}/>

            {gameState.phase === 'lobby' && <LobbyPage/>}
            {gameState.phase === 'settle-up' && <SettleUpPage gameState={gameState}/>}
        </>
    )
}

export default GamePage;