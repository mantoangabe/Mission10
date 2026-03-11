using Microsoft.EntityFrameworkCore;

namespace Mission10.Data;

public class BowlingDbContext : DbContext
{
    public BowlingDbContext(DbContextOptions<BowlingDbContext> options) : base(options)
    {
        
    }
    public DbSet<Bowlers> Bowlers { get; set; }
    public DbSet<Teams> Teams { get; set; }
}
