import {useState} from "react";

function LobbyPage() {
    const [startingStack, setStartingStack] = useState('500');
    const [smallBlind, setSmallBlind] = useState('5');
    const [bigBlind, setBigBlind] = useState('10');
    
    return (
        <>
            <h1>Lobby</h1>
            <input
                type="number"
                inputMode="numeric"
                min={100}
                max={10000}
                step={100}
                placeholder="Starting Stack" 
                value={startingStack} 
                onChange={(e) => setStartingStack(e.target.value)}
            />
            <input
                type="number"
                inputMode="numeric"
                min={100}
                max={10000}
                step={100}
                placeholder="Small Blind"
                value={smallBlind}
                onChange={(e) => setSmallBlind(e.target.value)}
            />
            <input
                type="number"
                inputMode="numeric"
                min={100}
                max={10000}
                step={100}
                placeholder="Big Blind"
                value={bigBlind}
                onChange={(e) => setBigBlind(e.target.value)}
            />
            <button>Start Game</button>
        </>
    )
}

export default LobbyPage;