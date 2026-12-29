namespace server.Table;

public class Table(string tableCode)
{
    public string TableCode { get; } = tableCode;
    public string Phase { get; set; } = "lobby";
    public string HostId { get; private set; }
    private readonly List<Player> _players = [];
    public IReadOnlyList<Player> Players => _players;

    public Player AddPlayer(string username, string connectionId)
    {
        var player = new Player
        {
            Id = Guid.NewGuid().ToString(),
            Name = username,
            ConnectionId = connectionId,
        };
        _players.Add(player);
        HostId ??= player.Id; // Table creator becomes host

        return player;
    }

    public bool TryRemovePlayer(string connectionId)
    {
        var player = _players.FirstOrDefault(p => p.ConnectionId == connectionId);
        if (player == null)
            return false;
        
        _players.Remove(player);
        return true;
    }
}