namespace TradeApi;

/// <summary>
/// In-memory trade storage shared by all requests. Every read and write goes through a
/// single lock so that check-then-act operations (such as closing a trade) are atomic.
/// </summary>
public sealed class TradeStore
{
    private readonly object _gate = new();
    private readonly Dictionary<Guid, Trade> _trades;

    public TradeStore(IEnumerable<Trade> seed)
    {
        _trades = seed.ToDictionary(trade => trade.Id);
    }

    /// <summary>All trades, newest first by creation time.</summary>
    public IReadOnlyList<Trade> GetAll()
    {
        Trade[] snapshot;
        lock (_gate)
        {
            snapshot = _trades.Values.ToArray();
        }

        return snapshot.OrderByDescending(trade => trade.CreatedAt).ToArray();
    }

    public Trade Add(NewTrade newTrade)
    {
        var trade = new Trade(Guid.NewGuid(), newTrade.Symbol, newTrade.Side, newTrade.Quantity, newTrade.Price,
            TradeStatus.Open, DateTimeOffset.UtcNow);

        lock (_gate)
        {
            _trades.Add(trade.Id, trade);
        }

        return trade;
    }

    public Trade? Find(Guid id)
    {
        lock (_gate)
        {
            return _trades.GetValueOrDefault(id);
        }
    }

    /// <summary>
    /// Closes an open trade. The status check and the write happen under the same lock, so when
    /// several requests race to close the same trade exactly one sees it open and succeeds.
    /// </summary>
    public CloseResult Close(Guid id)
    {
        lock (_gate)
        {
            if (!_trades.TryGetValue(id, out var trade))
                return new CloseResult(CloseOutcome.NotFound, null);

            if (trade.Status == TradeStatus.Closed)
                return new CloseResult(CloseOutcome.AlreadyClosed, trade);

            var closed = trade with { Status = TradeStatus.Closed };
            _trades[id] = closed;
            return new CloseResult(CloseOutcome.Closed, closed);
        }
    }
}

public enum CloseOutcome { Closed, NotFound, AlreadyClosed }

public readonly record struct CloseResult(CloseOutcome Outcome, Trade? Trade);
