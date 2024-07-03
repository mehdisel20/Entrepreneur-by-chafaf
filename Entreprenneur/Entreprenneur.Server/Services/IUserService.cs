using Entreprenneur.Server.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Entreprenneur.Server.Services
{
    public interface IUserService
    {
        Task<IEnumerable<User>> GetUsers();
        Task<User> GetUserById(string id);
        Task AddUser(User user);
        Task UpdateUser(User user);
        Task DeleteUser(string id);
    }
}
