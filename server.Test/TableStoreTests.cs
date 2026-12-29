using server.Table;

namespace server.Test;

public class TableStoreTests
{
    [Fact]
    public void Can_Create_Table()
    {
        var tableStore = new TableStore();
        
        var table = tableStore.Create();

        Assert.NotNull(table);
    }

    [Fact]
    public void Can_Get_Table_By_TableCode()
    {
        var tableStore = new TableStore();
        var createdTable = tableStore.Create();

        var table = tableStore.Get(createdTable!.TableCode);
        
        Assert.Equal(createdTable, table);
    }

    [Fact]
    public void Can_Not_Create_257_Tables()
    {
        var store = new TableStore();

        for (var i = 0; i <= 255; i++)
            Assert.NotNull(store.Create());

        Assert.Null(store.Create());
    }

    [Fact]
    public void Can_Remove_Player_By_ConnectionId()
    {
        var tableStore = new TableStore();
        tableStore.Create();
        tableStore.Create();
        var createdTable = tableStore.Create();
        var player = createdTable!.AddPlayer("matt", "123");

        var table = tableStore.RemovePlayerByConnectionId("123");

        Assert.Equal(createdTable, table);
        Assert.DoesNotContain(player, createdTable.Players);
    }

    [Fact]
    public void Removing_Absent_Player_Returns_Null()
    {
        var tableStore = new TableStore();
        var createdTable = tableStore.Create();
        createdTable!.AddPlayer("matt", "123");

        var table = tableStore.RemovePlayerByConnectionId("456");

        Assert.Null(table);
    }
}
