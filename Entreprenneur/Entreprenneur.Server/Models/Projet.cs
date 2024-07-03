namespace Entreprenneur.Server.Models
{
    public class Projet
    {
        public int Id { get; set; }
        public string titre { get; set; }
        public string description { get; set; }
        public string typeProjet { get; set; }
        public int SuperAdminId { get; set; }
        public Investissement investissement;
        public int invesstissementId { get; set; }
        public List<IFichier> fichiers { get; set; }
        public int EntrepreneurId { get; set; }
    }
}
