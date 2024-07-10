using System.Data;
using Microsoft.AspNetCore.Identity;
namespace Entreprenneur.Server.Models
{
    public class User : IdentityUser
    {

        //public string Id { get; set; }
        public string Nom { get; set; }
        public string Prenom { get; set; }
        //public string Email {  get; set; }
        public string DateNaiss { get; set; }
        public int Telephone {  get; set; }
        public string ville { get; set; }
        public string pays { get; set; }
        public int Experience { get; set; }


    }
}