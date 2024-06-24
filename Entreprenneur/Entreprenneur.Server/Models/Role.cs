namespace Entreprenneur.Server.Models
{
    public class Role
    {
        public int Id { get; set; }
        public string typeCompte { get; set; }
        public User user;
        public int UserId { get; set; }
    }
}
