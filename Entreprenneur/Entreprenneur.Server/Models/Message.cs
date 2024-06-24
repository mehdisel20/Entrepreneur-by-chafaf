namespace Entreprenneur.Server.Models
{
    public class Message
    {
        public int Id { get; set; }
        public string description { get; set; }
        public DateTime date { get; set; }
        //public User2 user1;
        //public int User1Id { get; set; }
        public User2 user2;
        public int User2Id { get; set; }
        public List<IFichier> Fichier { get; set; }
    }
}
