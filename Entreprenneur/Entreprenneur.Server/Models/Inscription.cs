namespace Entreprenneur.Server.Models
{
    public class Inscription
    {
        public int Id { get; set; }
        public string nom { get; set; }
        public string prenom { get; set; }
        public string email { get; set; }
        public int telephone { get; set; }
        public string ville { get; set; }
        public string pays { get; set; }
        public DateTime DateNaissance { get; set; }
        public string password { get; set; }
        public string confirmedPassword { get; set; }
        public List<User2> user2s { get; set; }
    }
}
