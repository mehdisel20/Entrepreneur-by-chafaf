namespace Entreprenneur.Server.Models
{
    public class SuperAdmin:User
    {
        public int Id { get; set; }
        public List<Projet> Projets { get; set; }
        public List<Notification> Notifications { get; set; }
    }
}
