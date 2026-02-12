import {
  getAllProviders,
  getTotalAppointments,
  getTotalProviders,
  getTotalServices,
  getTotalUsers,
} from "@/app/actions/dashboard-actions";
import AdminDashboard from "./component/page";

export default async function Admin(params) {
  const totalUsers = await getTotalUsers();
  const totalAppointments = await getTotalAppointments();
  const totalServices = await getTotalServices();
  const totalProvider = await getAllProviders();

  return (
    <AdminDashboard
      totalUsers={totalUsers}
      totalAppointments={totalAppointments}
      totalServices={totalServices}
      totalProvider={totalProvider}
    />
  );
}
