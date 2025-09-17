import { SiToyota } from "react-icons/si";
import SecTitle from "../../common/sec-title";
import ProjectCard from "./project-card";

export default function SecThree() {
  return (
    <section className="relative overflow-hidden !bg-black pt-[40px]">
      <div className="container relative z-10 py-[50px] mx-auto px-[40px] h-full flex flex-col gap-[60px] flex">
        <SecTitle title={"Latest Projects"} />
        <ul className="w-full flex gap-[150px] flex-wrap justify-center">
          <ProjectCard
            id="1"
            imgPath={`sec-three-project-1.jpg`}
            year={"2025"}
            title={"Maintenance ERP System"}
            client={
              <>
                El-rabi3 - D<SiToyota />
                Toyota
              </>
            }
            desc={
              "A comprehensive ERP system designed to streamline maintenance operations, enhance efficiency, and improve resource management for Toyota dealerships."
            }
          />
          <ProjectCard
            id="2"
            imgPath={`sec-three-project-2.png`}
            year={"2025"}
            title={"Stores ERP System"}
            client={<>Al-Manar - فارس للمفروشات والأدوات المنزلية</>}
            desc={
              "An all-in-one ERP system built to empower retail and wholesale stores, providing smarter control over products, customers, suppliers, and finances while boosting operational efficiency."
            }
          />
          <ProjectCard
            id="3"
            imgPath={`sec-three-project-3.jpg`}
            year={"2024"}
            title={"Nile Guides Website"}
            client={<>Mine</>}
            desc={
              "A smart platform connecting tourists with professional guides in Egypt. With instant bookings, Stripe payments, and an easy-to-use dashboard, Nile Guides makes discovering authentic experiences simple and seamless."
            }
          />
        </ul>
      </div>
    </section>
  );
}
