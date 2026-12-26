import {useState} from "react";

type Props = {
    onJoin: (code: string, name: string) => Promise<void>
    onBack: () => void
}

function JoinPage({onJoin, onBack}: Props) {
    const [gameCode, setGameCode] = useState('')
    const [name, setName] = useState('')

    return (
        <>
            <h1>Join Game Menu</h1>
            <input placeholder="Table code" value={gameCode} onChange={(e) => setGameCode(e.target.value)} />
            <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            <button onClick={async () => { await onJoin(gameCode, name) }}>Join Game</button>
            <button onClick={onBack}>Landing</button>
        </>
    )
}

export default JoinPage;
