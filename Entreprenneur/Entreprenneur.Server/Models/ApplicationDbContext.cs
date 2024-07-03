using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
namespace Entreprenneur.Server.Models
{
    public class ApplicationDbContext : IdentityDbContext<User>
    {
        public DbSet<User> Users {  get; set; } 

        //public DbSet<Entrepreneur> entrepreneurs { get; set; }
        //public DbSet<IFichier> fichier { get; set; }
        //public DbSet<Inscription> inscription { get; set; }
        //public DbSet<Investisseur> investisseurs { get; set; }
        //public DbSet<Investissement> investissements { get; set; }
        //public DbSet<Login> logins { get; set; }
        //public DbSet<Message> messages { get; set; }
        //public DbSet<Note> notes { get; set; }
        //public DbSet<Notification> notifications { get; set; }
        //public DbSet<Projet> projets { get; set; }
        //public DbSet<Role> roles { get; set; }
        //public DbSet<SuperAdmin> superAdmins { get; set; }
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            //    base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<IdentityUserLogin<string>>()
               .HasNoKey();
            modelBuilder.Entity<IdentityUserRole<string>>()
               .HasNoKey();
            modelBuilder.Entity<IdentityUserToken<string>>()
               .HasNoKey();


            //    // Définir les relations entre User et Login
            //    modelBuilder.Entity<User>()
            //        .HasOne(u => u.login)
            //        .WithMany()
            //        .HasForeignKey(u => u.LoginId)
            //        .OnDelete(DeleteBehavior.Cascade);

            //    // Définir les relations entre User et Role
            //    modelBuilder.Entity<User>()
            //        .HasMany(u => u.roles)
            //        .WithOne()
            //        .HasForeignKey(r => r.UserId)
            //        .OnDelete(DeleteBehavior.Cascade);

            //    // Ajouter d'autres configurations de relations ici si nécessaire

            //    // Seed initial roles
            //    SeedRoles(modelBuilder);

            //    // Seed initial admin user
            //    SeedAdminUser(modelBuilder);
        }
        //private void SeedRoles(ModelBuilder builder)
        //{
        //    builder.Entity<IdentityRole>().HasData(
        //        new IdentityRole
        //        {
        //            Id = "6ee2a5ea-ab9f-41a4-875e-fd4c1b142631",
        //            Name = "ADMIN",
        //            ConcurrencyStamp = "991e6117-550a-4823-a9b5-86db99beaf72",
        //            NormalizedName = "ADMIN"
        //        },
        //        new IdentityRole
        //        {
        //            Id = "df03e6fe-bb22-42bf-a972-6115b8270ad1",
        //            Name = "USER",
        //            ConcurrencyStamp = "0f1dc26a-a485-4bbb-bd0b-14ffa93a94e7",
        //            NormalizedName = "USER"
        //        }
        //    );
        //}

        private void SeedAdminUser(ModelBuilder builder)
        {
            //var hasher = new PasswordHasher<User>();

            //var adminUser = new User
            //{
            //    Id = "1",
            //    UserName = "superadmin",
            //    Email = "superadmin@gmail.com",
            //    NormalizedUserName = "SUPERADMIN",
            //    NormalizedEmail = "SUPERADMIN@GMAIL.COM",
            //    EmailConfirmed = true,
            //    PasswordHash = hasher.HashPassword(null, "SuperAdmin"),
            //    SecurityStamp = string.Empty,
            //    Nom = "Admin",
            //    prenom = "Admin",
            //    telephone = 0634567891, 
            //    email = "superadmin@gmail.com",
            //    ville = "Oujda",
            //    pays = "Maroc",
            //    LoginId = 1
            //};

            //builder.Entity<User>().HasData(adminUser);
        }
    }
}
