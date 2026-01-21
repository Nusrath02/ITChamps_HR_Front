import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="page-header">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Welcome back{user ? `, ${user.firstName || user.email}` : ""}</h1>
        </div>
      </div>
      <div className="grid">
        <div className="card">Users summary (placeholder)</div>
        <div className="card">Leaves summary (placeholder)</div>
        <div className="card">Payroll summary (placeholder)</div>
      </div>
    </Layout>
  );
};

export default Dashboard;
