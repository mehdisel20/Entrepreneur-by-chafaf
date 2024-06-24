using Microsoft.EntityFrameworkCore;
namespace Entreprenneur.Server.Models
{
    public class ApplicationDbContext : DbContext
    {
        public DbSet<Entrepreneur> entrepreneurs { get; set; }
        public DbSet<IFichier> fichier { get; set; }
        public DbSet<Inscription> inscription { get; set; }
        public DbSet<Investisseur> investisseurs { get; set; }
        public DbSet<Investissement> investissements { get; set; }
        public DbSet<Login> logins { get; set; }
        public DbSet<Message> messages { get; set; }
        public DbSet<Note> notes { get; set; }
        public DbSet<Notification> notifications { get; set; }
        public DbSet<Projet> projets { get; set; }
        public DbSet<Role> roles { get; set; }
        public DbSet<SuperAdmin> superAdmins { get; set; }
        public DbSet<User2> user2s { get; set; }
        public DbSet<User> users { get; set; }
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }
        //protected override void OnModelCreating(ModelBuilder modelBuilder)
        //{

        //}
    }
}
