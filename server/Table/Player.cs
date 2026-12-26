namespace server.Table;

public class Player
{
    public required string Id { get; init; }
    public required string Name { get; init; }
    public string? ConnectionId { get; set; } // SignalR ConnectionID - changes on reconnection
}