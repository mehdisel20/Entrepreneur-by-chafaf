namespace Entreprenneur.Server.Models
{
    public class IFichier
    {
        public int Id { get; set; }
        public Projet projet;
        public int ProjetId { get; set; }
        public Message message;
        public int MessagesId { get; set; }
    }
}
