namespace Entreprenneur.Server.Models
{
    public class Login
    {
        public int Id { get; set; }
        public string email { get; set; }
        public string password { get; set; }
        public User user;
        public int UserId { get; set; }
    }
}
