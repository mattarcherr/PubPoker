
type Props = { players: { id: string; name: string }[] }

function LobbyPage({ players }: Props) {
    return (
        <>
            <h1>Lobby</h1>
            <ul>
                {players.map(p => <li key={p.id}>{p.name}</li>)}
            </ul>
            <button>Start Game</button>
        </>
    )
}

export default LobbyPage;