using Microsoft.EntityFrameworkCore;
using ruleta.Models;

namespace ruleta.Data
{
    public class RouletteDbContext : DbContext
    {
        public RouletteDbContext(DbContextOptions<RouletteDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configurar el índice único para el nombre del usuario (case-insensitive)
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Name)
                .IsUnique()
                .HasDatabaseName("IX_Users_Name");

            // Configurar el nombre de la tabla
            modelBuilder.Entity<User>()
                .ToTable("Users");

            // Configurar propiedades
            modelBuilder.Entity<User>()
                .Property(u => u.Name)
                .IsRequired()
                .HasMaxLength(100);

            modelBuilder.Entity<User>()
                .Property(u => u.Balance)
                .HasColumnType("decimal(18,2)");

            modelBuilder.Entity<User>()
                .Property(u => u.CreatedAt)
                .HasDefaultValueSql("GETUTCDATE()");

            modelBuilder.Entity<User>()
                .Property(u => u.UpdatedAt)
                .HasDefaultValueSql("GETUTCDATE()");
        }
    }
}
