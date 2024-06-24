namespace Entreprenneur.Server.Models
{
    public class Investissement
    {
        public int Id { get; set; }
        public List<Investisseur> investisseurs { get; set; }
        public List<Projet> projets { get; set; }
    }
}
