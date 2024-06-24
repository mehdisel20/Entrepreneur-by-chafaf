namespace Entreprenneur.Server.Models
{
    public class Entrepreneur:User2
    {
        public List<Projet> projets { get; set; }
        public int Id { get; set; }
        public int Experience { get; set; }
    }
}
