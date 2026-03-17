namespace DjPerformer.Models;

public class Event
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Venue { get; set; } = "";
    public string City { get; set; } = "";
    public string Country { get; set; } = "";
    public DateTime EventDate { get; set; }
    public string TicketUrl { get; set; } = "";
    public bool IsSoldOut { get; set; }
    public string? Description { get; set; }
}

public class BookingInquiry
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
    public string EventType { get; set; } = "";
    public string Message { get; set; } = "";
    public DateTime SubmittedAt { get; set; }
    public string Status { get; set; } = "pending";
}

public class MixTrack
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Genre { get; set; } = "";
    public string SoundcloudUrl { get; set; } = "";
    public string Duration { get; set; } = "";
    public int Year { get; set; }
}

public class User
{
    public int Id { get; set; }
    public string Email { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public string DisplayName { get; set; } = "";
    public DateTime CreatedAt { get; set; }
    public string Role { get; set; } = "user";
}
