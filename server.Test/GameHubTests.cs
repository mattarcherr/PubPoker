using Microsoft.AspNetCore.Http.Connections;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.SignalR;
using Microsoft.AspNetCore.SignalR.Client;

namespace server.Test;

public class GameHubTests(WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    private async Task<HubConnection> ConnectAsync()
    {
        var connection = new HubConnectionBuilder()
            .WithUrl("http://localhost/hub", options =>
            {
                options.HttpMessageHandlerFactory = _ => factory.Server.CreateHandler();
                options.Transports = HttpTransportType.LongPolling;
            })
            .Build();
        await connection.StartAsync();
        return connection;
    }

    [Fact]
    public async Task Players_can_connect_to_the_hub()
    {
        await using var player = await ConnectAsync();

        Assert.Equal(HubConnectionState.Connected, player.State);
    }

    [Fact]
    public async Task Joining_Unknown_Table_Fails()
    {
        await using var player = await ConnectAsync();
        
        var ex = await Assert.ThrowsAsync<HubException>(() => player.InvokeAsync("JoinGame", "ZZ", "Matt"));

        Assert.Contains("Unable to find table ZZ", ex.Message);
    }
}
