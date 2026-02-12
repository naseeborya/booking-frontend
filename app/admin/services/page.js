import { getAllServices } from "@/app/actions/services";
import ServicesWrapper from "./components/ServicesWrapper";

export default async function ServicesManagement(params) {
  const services = await getAllServices();

  console.log("all users are ", services);
  return (
    <div>
      <ServicesWrapper services={services} />
    </div>
  );
}
