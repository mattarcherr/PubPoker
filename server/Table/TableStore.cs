using System.Collections.Concurrent;

namespace server.Table;

public class TableStore
{
    private readonly ConcurrentDictionary<string, Table> _tables = new();

    public Table? Create()
    {
        if (_tables.Count > 255)
            return null;
        
        while (true)
        {
            var tableCode = new Random().GetHexString(2);
            if (!_tables.ContainsKey(tableCode))
                return _tables[tableCode] = new Table(tableCode);
        } 
    }

    public Table? Get(string code) => _tables.GetValueOrDefault(code);

    public Table? RemovePlayerByConnectionId(string connectionId)
    {
        foreach (var kvp in _tables)
            if (kvp.Value.TryRemovePlayer(connectionId))
                return kvp.Value;
        return null;
    }

    // public string[] GetTableCodes() => [.. _tables.Keys];
}