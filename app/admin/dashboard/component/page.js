export default function AdminDashboard({
  totalUsers,
  totalAppointments,
  totalServices,
  totalProvider,
}) {
  return (
    <div>
      {" "}
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>{" "}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {" "}
        <StatCard title="Total Users" value={totalUsers} />{" "}
        <StatCard title="Appointments" value={totalAppointments} />{" "}
        <StatCard title="Services" value={totalServices} />{" "}
        <StatCard title="Providers" value={totalProvider.length} />{" "}
      </div>{" "}
    </div>
  );
}
function StatCard({ title, value }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      {" "}
      <p className="text-zinc-500">{title}</p>{" "}
      <p className="text-3xl font-bold mt-2">{value}</p>{" "}
    </div>
  );
}
