using Microsoft.Data.Sqlite;
using DjPerformer.Models;

namespace DjPerformer.Data;

public class DatabaseService
{
    private readonly string _connectionString;

    public DatabaseService(IConfiguration config)
    {
        _connectionString = config.GetConnectionString("DefaultConnection")
            ?? "Data Source=/app/data/djperformer.db";
        InitializeDatabase();
    }

    private SqliteConnection GetConnection() => new SqliteConnection(_connectionString);

    private void InitializeDatabase()
    {
        using var conn = GetConnection();
        conn.Open();

        var cmd = conn.CreateCommand();
        cmd.CommandText = @"
            CREATE TABLE IF NOT EXISTS Events (
                Id INTEGER PRIMARY KEY AUTOINCREMENT,
                Title TEXT NOT NULL,
                Venue TEXT NOT NULL,
                City TEXT NOT NULL,
                Country TEXT NOT NULL,
                EventDate TEXT NOT NULL,
                TicketUrl TEXT,
                IsSoldOut INTEGER DEFAULT 0,
                Description TEXT
            );

            CREATE TABLE IF NOT EXISTS BookingInquiries (
                Id INTEGER PRIMARY KEY AUTOINCREMENT,
                Name TEXT NOT NULL,
                Email TEXT NOT NULL,
                EventType TEXT NOT NULL,
                Message TEXT NOT NULL,
                SubmittedAt TEXT NOT NULL,
                Status TEXT DEFAULT 'pending'
            );

            CREATE TABLE IF NOT EXISTS MixTracks (
                Id INTEGER PRIMARY KEY AUTOINCREMENT,
                Title TEXT NOT NULL,
                Genre TEXT NOT NULL,
                SoundcloudUrl TEXT NOT NULL,
                Duration TEXT,
                Year INTEGER
            );

            CREATE TABLE IF NOT EXISTS Users (
                Id INTEGER PRIMARY KEY AUTOINCREMENT,
                Email TEXT NOT NULL UNIQUE,
                PasswordHash TEXT NOT NULL,
                DisplayName TEXT NOT NULL,
                CreatedAt TEXT NOT NULL,
                Role TEXT NOT NULL DEFAULT 'user'
            );
        ";
        cmd.ExecuteNonQuery();
        SeedData(conn);
    }

    private void SeedData(SqliteConnection conn)
    {
        var check = conn.CreateCommand();
        check.CommandText = "SELECT COUNT(*) FROM Events";
        var count = (long)(check.ExecuteScalar() ?? 0L);
        if (count > 0) return;

        var seed = conn.CreateCommand();
        seed.CommandText = @"
            INSERT INTO Events (Title, Venue, City, Country, EventDate, TicketUrl, IsSoldOut, Description) VALUES
            ('Resonance Festival', 'The Iron Foundry', 'Berlin', 'Germany', '2026-06-15T22:00:00', 'https://tickets.example.com/1', 0, 'A night of deep tech and minimal house'),
            ('Clockwork Raves', 'Vault 44', 'Amsterdam', 'Netherlands', '2026-07-04T23:00:00', 'https://tickets.example.com/2', 0, 'Underground warehouse experience'),
            ('The Steam Sessions', 'Boiler Room Live', 'London', 'UK', '2026-05-20T21:00:00', 'https://tickets.example.com/3', 1, 'Intimate live recording session'),
            ('Aether Club Night', 'Parallax', 'Barcelona', 'Spain', '2026-08-12T00:00:00', 'https://tickets.example.com/4', 0, 'Open air summer terrace'),
            ('Pressure Valve', 'Tresor', 'Berlin', 'Germany', '2026-09-01T22:00:00', 'https://tickets.example.com/5', 0, 'The legendary Tresor basement');

            INSERT INTO MixTracks (Title, Genre, SoundcloudUrl, Duration, Year) VALUES
            ('Brass & Bass Vol. 1', 'Tech House', 'https://soundcloud.com/example/brass-bass-1', '1:02:14', 2025),
            ('Copper Frequencies', 'Minimal Techno', 'https://soundcloud.com/example/copper-freq', '58:30', 2025),
            ('The Gear Room Sessions', 'Deep House', 'https://soundcloud.com/example/gear-room', '1:15:44', 2024),
            ('Pneumatic Pressure', 'Industrial Techno', 'https://soundcloud.com/example/pneumatic', '47:22', 2024);
        ";
        seed.ExecuteNonQuery();
    }

    // --- Events ---
    public List<Event> GetUpcomingEvents()
    {
        var events = new List<Event>();
        using var conn = GetConnection();
        conn.Open();
        var cmd = conn.CreateCommand();
        cmd.CommandText = "SELECT * FROM Events WHERE EventDate >= @now ORDER BY EventDate ASC";
        cmd.Parameters.AddWithValue("@now", DateTime.UtcNow.ToString("o"));
        using var reader = cmd.ExecuteReader();
        while (reader.Read())
            events.Add(MapEvent(reader));
        return events;
    }

    private Event MapEvent(SqliteDataReader r) => new()
    {
        Id = r.GetInt32(0),
        Title = r.GetString(1),
        Venue = r.GetString(2),
        City = r.GetString(3),
        Country = r.GetString(4),
        EventDate = DateTime.Parse(r.GetString(5)),
        TicketUrl = r.IsDBNull(6) ? "" : r.GetString(6),
        IsSoldOut = r.GetInt32(7) == 1,
        Description = r.IsDBNull(8) ? null : r.GetString(8)
    };

    // --- Booking ---
    public int CreateBookingInquiry(BookingInquiry inquiry)
    {
        using var conn = GetConnection();
        conn.Open();
        var cmd = conn.CreateCommand();
        cmd.CommandText = @"
            INSERT INTO BookingInquiries (Name, Email, EventType, Message, SubmittedAt)
            VALUES (@name, @email, @type, @msg, @date);
            SELECT last_insert_rowid();";
        cmd.Parameters.AddWithValue("@name", inquiry.Name);
        cmd.Parameters.AddWithValue("@email", inquiry.Email);
        cmd.Parameters.AddWithValue("@type", inquiry.EventType);
        cmd.Parameters.AddWithValue("@msg", inquiry.Message);
        cmd.Parameters.AddWithValue("@date", DateTime.UtcNow.ToString("o"));
        return (int)(long)(cmd.ExecuteScalar() ?? 0);
    }

    // --- Mixes ---
    public List<MixTrack> GetMixes()
    {
        var mixes = new List<MixTrack>();
        using var conn = GetConnection();
        conn.Open();
        var cmd = conn.CreateCommand();
        cmd.CommandText = "SELECT * FROM MixTracks ORDER BY Year DESC";
        using var reader = cmd.ExecuteReader();
        while (reader.Read())
            mixes.Add(new MixTrack
            {
                Id = reader.GetInt32(0),
                Title = reader.GetString(1),
                Genre = reader.GetString(2),
                SoundcloudUrl = reader.GetString(3),
                Duration = reader.IsDBNull(4) ? "" : reader.GetString(4),
                Year = reader.GetInt32(5)
            });
        return mixes;
    }

    // --- Users / Auth ---
    public User? GetUserByEmail(string email)
    {
        using var conn = GetConnection();
        conn.Open();
        var cmd = conn.CreateCommand();
        cmd.CommandText = "SELECT Id, Email, PasswordHash, DisplayName, CreatedAt, Role FROM Users WHERE Email = @email LIMIT 1";
        cmd.Parameters.AddWithValue("@email", email);
        using var reader = cmd.ExecuteReader();
        if (!reader.Read()) return null;
        return new User
        {
            Id = reader.GetInt32(0),
            Email = reader.GetString(1),
            PasswordHash = reader.GetString(2),
            DisplayName = reader.GetString(3),
            CreatedAt = DateTime.Parse(reader.GetString(4)),
            Role = reader.GetString(5)
        };
    }

    public int CreateUser(string email, string passwordHash, string displayName, string role)
    {
        using var conn = GetConnection();
        conn.Open();
        var cmd = conn.CreateCommand();
        cmd.CommandText = @"
            INSERT INTO Users (Email, PasswordHash, DisplayName, CreatedAt, Role)
            VALUES (@email, @pwd, @name, @created, @role);
            SELECT last_insert_rowid();";
        cmd.Parameters.AddWithValue("@email", email);
        cmd.Parameters.AddWithValue("@pwd", passwordHash);
        cmd.Parameters.AddWithValue("@name", displayName);
        cmd.Parameters.AddWithValue("@created", DateTime.UtcNow.ToString("o"));
        return (int)(long)(cmd.ExecuteScalar() ?? 0);
    }

    public bool HasAnyUsers()
    {
        using var conn = GetConnection();
        conn.Open();
        var cmd = conn.CreateCommand();
        cmd.CommandText = "SELECT COUNT(*) FROM Users";
        var count = (long)(cmd.ExecuteScalar() ?? 0L);
        return count > 0;
    }
}
