import { useQuery } from "@tanstack/react-query";
import Layout from "../components/Layout";
import { api } from "../config/api";
import type { AuthUser } from "../types";

type UserWithPayroll = AuthUser & {
  department?: string;
  designation?: string;
  employeeCode?: string;
};

const fetchUsers = async () => {
  const { data } = await api.get<UserWithPayroll[]>("/users");
  return data;
};

const Users = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  return (
    <Layout>
      <div className="page-header">
        <div>
          <p className="eyebrow">Team</p>
          <h1>Users</h1>
        </div>
      </div>
      <div className="card">
        {isLoading && <p>Loading users...</p>}
        {error && <p className="error">Failed to load users</p>}
        {data && (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Department</th>
                <th>Designation</th>
              </tr>
            </thead>
            <tbody>
              {data.map((user) => (
                <tr key={user.id}>
                  <td>
                    {user.firstName} {user.lastName}
                  </td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.department || "-"}</td>
                  <td>{user.designation || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
};

export default Users;
