using System.Reflection.Metadata.Ecma335;
using System.Runtime.InteropServices.ComTypes;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.SignalR;
using server.Table;

namespace server.Hubs;

public class GameHub(TableStore tableStore) : Hub
{
    public async Task CreateGame(string username)
    {
        var table = tableStore.Create() ??
                    throw new HubException("Server's table capacity is full");
        await Groups.AddToGroupAsync(Context.ConnectionId, table.TableCode);
        table.AddPlayer(username, Context.ConnectionId);
        
        Console.WriteLine($"CreateTable - {table.TableCode}");

        await SendGameState(table);
    }
    
    public async Task JoinGame(string tableCode, string username)
    {
        Console.WriteLine($"Join Table: {tableCode} for {username}");
        var table = tableStore.Get(tableCode) ?? 
                    throw new HubException("Unable to find table " + tableCode);
        
        table.AddPlayer(username, Context.ConnectionId);
        await Groups.AddToGroupAsync(Context.ConnectionId, tableCode);
        
        await Clients.Group(tableCode).SendAsync("GameUpdated", new
        {
            table.TableCode,
            Phase = "lobby",
            Players = table.Players.Select(p => new { p.Id, p.Name }),
        });
    }

    public async Task LeaveGame()
    {
        Console.WriteLine($"Leave Table for {Context.ConnectionId}");
        var table = tableStore.RemovePlayerByConnectionId(Context.ConnectionId) ?? 
                    throw new HubException("Server error: LeaveGame failed");
        
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, table.TableCode);
        
        await SendGameState(table);
        await  Clients.Caller.SendAsync("GameUpdated", null);
    }
    
    private Task SendGameState(Table.Table table) =>
        Clients.Group(table.TableCode).SendAsync("GameUpdated", new
        {
            table.TableCode,
            table.Phase,
            table.Players,
            table.HostId,
        });
}