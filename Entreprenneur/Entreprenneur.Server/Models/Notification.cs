namespace Entreprenneur.Server.Models
{
    public class Notification
    {
        public int Id { get; set; }
        public string Description { get; set; }
        public string Title { get; set; }
        public SuperAdmin superAdmin;
        public int SuperAdminId { get; set; }
    }
}
