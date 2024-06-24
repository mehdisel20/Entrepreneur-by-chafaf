using System.Data;
namespace Entreprenneur.Server.Models
{
    public class User
    {

        public int Id { get; set; }
        public string Nom { get; set; }
        public string prenom { get; set; }
        public int telephone { get; set; }
        public string email { get; set; }
        public string ville { get; set; }
        public string pays { get; set; }
        public Login login;
        public int LoginId { get; set; }
        public List<Role> roles { get; set; }
    }
}