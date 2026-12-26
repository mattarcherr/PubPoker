import type { GameState } from '../types.ts'

type Props = {
    gameState: GameState
    inert?: boolean      // ? = optional
    leaveGame: () => Promise<void>
}

function TablePage({ gameState, inert, leaveGame }: Props) {

    return (
        <>
            <div
                inert={inert}
                style={{
                    width: '60vw',
                    height: '85dvh',
                    margin: '5dvh auto',
                    background: '#1B4D3E',
                    borderRadius: '50%',
                    opacity: inert ? 0.4 : 1,
                    display: 'flex',             // lay out the names with flexbox
                    flexDirection: 'column',     // stack them top to bottom
                    justifyContent: 'center',    // centre them up and down
                    alignItems: 'center',        // centre them left to right
                    color: 'white',
                }}
            >
                <h1>Table Code: {gameState.tableCode}</h1>
                {gameState.players.map(player => (
                    <div key={player.id}>{player.name}</div>
                ))}
            </div>
            <button onClick={async () => { await leaveGame() }}>Disconnect</button>
        </>
    )
}

export default TablePage;