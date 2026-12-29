export type GameState = {
    tableCode: string
    phase: 'lobby' | 'table' | 'settle-up'
    players: { id: string; name: string }[]
    hostId: string
}