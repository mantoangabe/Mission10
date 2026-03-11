using Microsoft.AspNetCore.Mvc;
using Mission10.Data;

namespace Mission10.Controllers;

[Route("api/[Controller]")]
[ApiController]
public class BowlerController : ControllerBase
{
    private BowlingDbContext _bowlerDbContext;
    public BowlerController(BowlingDbContext temp)
    {
        _bowlerDbContext = temp;
    }

    [HttpGet(Name = "GetBowlers")]
    public IActionResult GetBowlers()
    {
        var bowlers = _bowlerDbContext.Bowlers
            .Join(
                _bowlerDbContext.Teams,
                bowler => bowler.TeamId,
                team => team.TeamId,
                (bowler, team) => new
                {
                    bowler.BowlerId,
                    bowler.BowlerFirstName,
                    bowler.BowlerMiddleInit,
                    bowler.BowlerLastName,
                    bowler.BowlerAddress,
                    bowler.BowlerCity,
                    bowler.BowlerState,
                    bowler.BowlerZip,
                    bowler.BowlerPhoneNumber,
                    bowler.TeamId,
                    team.TeamName
                })
            .Where(bowler => bowler.TeamName == "Marlins" || bowler.TeamName == "Sharks")
            .ToList();

        return Ok(bowlers);
    }
}
