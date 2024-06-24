namespace Entreprenneur.Server.Models
{
    public class User2:User
    {
        public int Id { get; set; }
        public List<Note> notes { get; set; }
        //public List<Note> notes1 { get; set; }
        public List<Message> messages { get; set; }
        //public List<Message> messages2 { get; set; }
        public Inscription inscription;
        public int InscriptionId { get; set; }
    }
}