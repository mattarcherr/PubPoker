namespace server.Test;

public class TableTests
{
    [Fact]
    public void Player_Can_Join_Table()
    {
        var table = new Table.Table("FF");
        
        var player = table.AddPlayer("Matt", Guid.NewGuid().ToString());
        
        Assert.Contains(player,  table.Players);
    }

    [Fact]
    public void Player_Can_Leave_Table()
    {
        var table = new Table.Table("FF");
        var connId = Guid.NewGuid().ToString();
        var player = table.AddPlayer("Matt", connId);
        
        var removed = table.TryRemovePlayer(connId);
        
        Assert.True(removed);
        Assert.DoesNotContain(player, table.Players);
    }

    [Fact]
    public void Removing_Unknown_Player_Returns_False()
    {
        var table = new Table.Table("FF");
        var player = table.AddPlayer("Matt", "123");

        var removed = table.TryRemovePlayer("456");

        Assert.False(removed);
        Assert.Contains(player, table.Players);
    }
}
