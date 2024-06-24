namespace Entreprenneur.Server.Models
{
    public class Note
    {
        public int Id { get; set; }
        public int note { get; set; }
        public string description { get; set; }
        public string NoteRessources { get; set; }
        //public User2 user1;
        //public int IdUser1 { get; set; }
        public User2 user2;
        public int IdUser2 { get; set; }
    }
}
