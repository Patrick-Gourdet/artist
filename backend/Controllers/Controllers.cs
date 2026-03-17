using Microsoft.AspNetCore.Mvc;
using DjPerformer.Data;
using DjPerformer.Models;

namespace DjPerformer.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EventsController : ControllerBase
{
    private readonly DatabaseService _db;
    public EventsController(DatabaseService db) => _db = db;

    [HttpGet]
    public IActionResult GetEvents() => Ok(_db.GetUpcomingEvents());
}

[ApiController]
[Route("api/[controller]")]
public class BookingController : ControllerBase
{
    private readonly DatabaseService _db;
    public BookingController(DatabaseService db) => _db = db;

    [HttpPost]
    public IActionResult Submit([FromBody] BookingInquiry inquiry)
    {
        if (string.IsNullOrWhiteSpace(inquiry.Name) || string.IsNullOrWhiteSpace(inquiry.Email))
            return BadRequest(new { error = "Name and email are required." });

        var id = _db.CreateBookingInquiry(inquiry);
        return Ok(new { id, message = "Booking inquiry received. We will contact you shortly." });
    }
}

[ApiController]
[Route("api/[controller]")]
public class MixesController : ControllerBase
{
    private readonly DatabaseService _db;
    public MixesController(DatabaseService db) => _db = db;

    [HttpGet]
    public IActionResult GetMixes() => Ok(_db.GetMixes());
}
