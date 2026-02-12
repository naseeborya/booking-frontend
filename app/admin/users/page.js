import { getAllUsers } from "@/app/actions/users";
import UserWrapper from "./components/UserWrapper";

export default async function UserManagement(params) {
  const users = await getAllUsers();

  console.log("all users are ", users);
  return (
    <div>
      <UserWrapper users={users} />
    </div>
  );
}
