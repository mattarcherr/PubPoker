// src/pages/TablePage.tsx
import type { GameState } from '../types.ts'

type Props = {
    gameState: GameState
}

function SettleUpPage({ gameState }: Props) {
    return (
        <>
            <h1>SettleUp</h1>
            <ul>
                {gameState.players.map(p => <li key={p.id}>{p.name}</li>)}
            </ul>
        </>
    )
}

export default SettleUpPage;