namespace Entreprenneur.Server.Models
{
    public class Investisseur:User2
    {
        public int Id { get; set; }
        public Investissement investissement;
        public int InvesstissementId { get; set; }
    }
}
