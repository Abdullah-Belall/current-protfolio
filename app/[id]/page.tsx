"use client";
import { SiToyota } from "react-icons/si";
import SecTitle from "../components/common/sec-title";
import { GiDandelionFlower } from "react-icons/gi";
import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

export default function ProjectPage() {
  const [image, setImage] = useState<null | string>(null);
  const params = useParams();
  const id = params.id;
  const project = projects.find((p) => p.id === id);
  if (!project) {
    return <div>Project not found</div>;
  }
  const techColumns = project.used_technologies.slice(
    0,
    Math.ceil(project.used_technologies.length / 2)
  );
  const techColumns2 = project.used_technologies.slice(
    Math.ceil(project.used_technologies.length / 2)
  );
  return (
    <>
      <section className="container mx-auto px-[40px] py-[50px] flex flex-col xl:flex-row justify-between">
        <div>
          <SecTitle title={"Project Details"} />
          <h1 className="mt-[40px] font- text-[25px] font-bold">{project.title}</h1>
          <p className="max-w-[600px] mt-[20px] text-[14px]">{project.desc}</p>
          {project.clients.length > 0 && (
            <>
              <div className="font-caprasimo mt-[30px] text-[20px] flex items-center gap-[7px]">
                <GiDandelionFlower className="text-main text-[18px]" />
                Clients
              </div>
              <ul className="flex flex-col ml-[30px] mt-[20px] gap-[10px]">
                {project.clients.map((client, index) => (
                  <li key={index}>
                    <span className="text-[14px] flex items-center">
                      {index + 1}. {client}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="font-caprasimo mt-[30px] text-[20px] flex items-center gap-[7px]">
            <GiDandelionFlower className="text-main text-[18px]" />
            Used Technologies
          </div>
          <div className="flex gap-[60px]">
            <ul className="flex flex-col ml-[30px] mt-[20px] gap-[5px]">
              {techColumns.map((tech, index) => (
                <li key={index}>
                  <span className="text-[14px]">
                    {index + 1}. {tech}
                  </span>
                </li>
              ))}
            </ul>
            <ul className="flex flex-col ml-[30px] mt-[20px] gap-[5px]">
              {techColumns2.map((tech, index) => (
                <li key={index}>
                  <span className="text-[14px]">
                    {index + techColumns.length + 1}. {tech}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="font-caprasimo mt-[30px] text-[20px] flex items-center gap-[7px]">
            <GiDandelionFlower className="text-main text-[18px]" />
            System Features
          </div>
          <ul className="flex flex-col ml-[30px] mt-[20px] gap-[5px]">
            {project.important_topics.map((topic, index) => (
              <li key={index} className="mb-[15px]">
                <h2 className="text-[16px] font-bold">
                  {index + 1}. {topic.title}
                </h2>
                <p className="text-[12px] ml-[20px] max-w-[400px] mt-[2px]">{topic.desc}</p>
              </li>
            ))}
          </ul>
          <div className="font-caprasimo mt-[30px] text-[20px] flex items-center gap-[7px]">
            <GiDandelionFlower className="text-main text-[18px]" />
            Deployments
          </div>
          <ul className="flex flex-col ml-[30px] mt-[20px] gap-[5px]">
            {project.deployment.map((dep, index) => (
              <li key={index}>
                <span className="text-[14px]">
                  {index + 1}. {dep.title}: {dep.value}
                </span>
              </li>
            ))}
          </ul>
          <div className="font-caprasimo mt-[30px] text-[20px] flex items-center gap-[7px]">
            <GiDandelionFlower className="text-main text-[18px]" />
            Repositories
          </div>
          <ul className="flex flex-col ml-[30px] mt-[20px] gap-[5px]">
            {project.links.map((dep, index) => (
              <li key={index}>
                <span className="text-[14px]">
                  {index + 1}. {dep.title}:{" "}
                  <Link className="underline hover:no-underline" href={`https://${dep.url}`}>
                    {dep.url}
                  </Link>{" "}
                  {dep.branch && `(branch: ${dep.branch})`}
                </span>
              </li>
            ))}
          </ul>
        </div>
        {project.images.length > 0 && (
          <div className="flex flex-col gap-[20px] xl:mt-[100px]">
            <div className="font-caprasimo mt-[30px] text-[20px] flex items-center gap-[7px]">
              <GiDandelionFlower className="text-main text-[18px]" />
              System Snapshots
            </div>
            <div className="flex flex-wrap justify-center gap-[10px] max-w-[500px] h-fit">
              {project.images.map((img, index) => (
                <div key={index} onClick={() => setImage(img)} className="w-[240px] cursor-pointer">
                  <img className="w-full h-full object-contain" src={img} alt="" />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
      {image && (
        <>
          <div
            onClick={() => setImage(null)}
            className="fixed left-0 top-0 w-full h-dvh bg-[black] opacity-[.5]"
          ></div>
          <div className="w-full px-[20px] md:w-[720px] fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <img className="w-full h-full object-contain" src={image} alt="" />
          </div>
        </>
      )}
    </>
  );
}

const projects = [
  {
    id: "1",
    year: "2025",
    title: "Maintenance ERP System",
    clients: [
      <>El-rabi3 Service Center</>,
      <>
        D<SiToyota />
        Toyota
      </>,
    ],
    desc: `An integrated accounting system for managing maintenance centers, our system provides you with a professional tool to manage all aspects of your maintenance center from one place. It features an easy-to-use main interface that displays key metrics such as inventory cost, total inventory value, total customer debts, and your total debts to suppliers.

Built on a multi-tenant architecture, the system is deployed from a single source code on the hosting server. Each client is distinguished by their domain during the first setup, after which a unique tenant_id is assigned. This tenant_id, linked to the domain, ensures that all records in every table are securely and logically separated for each client.

This system gives you a comprehensive and accurate view of your maintenance center, automating daily tasks and providing smart alerts that save you time and increase management efficiency.`,
    important_topics: [
      {
        title: "Flexibility in Use",
        desc: "You can fully manage the system from your phone without the need for a computer. It works with the same efficiency when using a PC or laptop.",
      },
      {
        title: "Customer Relationship Management (CRM)",
        desc: "The system periodically sends you predefined alerts that you set to remind customers.",
      },
      {
        title: "Predefined Accounts",
        desc: "The system automatically calculates the total debts of customers and your total debts to suppliers.",
      },
      {
        title: "Permissions",
        desc: "The system includes 3 permission levels: Regular Employee who can issue invoices and manage products without sensitive access, Supervisor who can view everything without editing, and Owner with full privileges.",
      },
      {
        title: "Reports & Telegram Integration",
        desc: "Generate a comprehensive daily report (sales, returns, expenses, production, raw materials) with the ability to send reports or important notifications directly to Telegram with one click.",
      },
      {
        title: "Interactive Charts",
        desc: "Provides interactive chart reports showing sales and net profits by days of the current month, months of the current year, and previous years.",
      },
      {
        title: "Special Daily Report",
        desc: "Extract a report for any selected day and send it to Telegram with one click, displayed in a highly attractive format.",
      },
      {
        title: "Product & Inventory Management",
        desc: "Organize products into categories → products → items. When adding new quantities, they are linked to a supplier with an automatic cost invoice. You can also track supplier debts, pay in installments, and perform stocktaking for items and equipment.",
      },
      {
        title: "Employee & Payroll Management",
        desc: "Register salaries with attendance, deductions, and loans (including installment scheduling). You can suspend or terminate employees, pay salaries individually or in bulk, and automatically record them as expense invoices.",
      },
      {
        title: "Supplier Management",
        desc: "Register suppliers and link them with purchases and invoices, while tracking payment status and installment settlements.",
      },
      {
        title: "Customer & Vehicle Management",
        desc: "Add customers and record their car details. Create periodic alerts (e.g., oil change) that are sent to Telegram. Generate invoices linked to cars (cash, installment, credit) and automatically send PDF copies to Telegram. Manage sales invoices with print, edit, and returns options. View invoice costs and consolidate all invoices for a single car into one unified invoice.",
      },
      {
        title: "Other Expenses Management",
        desc: "Add irregular expenses such as rent, electricity, gas, and more.",
      },
    ],
    used_technologies: [
      "Nest.ts",
      "Json Web Token (JWT)",
      "Bcrypt",
      "TypeORM",
      "PostgreSQL",
      "Next.ts",
      "Material UI",
      "Tailwind CSS",
      "daysjs",
      "axios",
    ],
    links: [
      {
        title: "Frontend Repository",
        url: "github.com/Abdullah-Belall/Accounting-Cars-Frontend",
      },
      {
        title: "Backend Repository",
        url: "github.com/Abdullah-Belall/Accounting-Nest.ts",
        branch: "cars-maintenance",
      },
    ],
    deployment: [
      {
        title: "Frontend",
        value: "vercel",
      },
      {
        title: "Backend",
        value: "VPS (Ubuntu) - Hetzner",
      },
    ],
    images: [
      "maintenance/image1.png",
      "maintenance/image2.png",
      "maintenance/image3.png",
      "maintenance/image6.png",
      "maintenance/image7.png",
      "maintenance/image8.png",
      "maintenance/image9.png",
    ],
  },
  {
    id: "2",
    year: "2025",
    title: "Stores ERP System",
    clients: [<>Retail Stores</>, <>Wholesale Shops</>],
    desc: `A complete ERP solution for retail and wholesale stores, providing full control over products, categories, invoices, returns, customers, suppliers, and expenses. The system automates stock movements, handles debts, and generates accurate financial and sales reports, making it an essential tool for any store owner.`,
    important_topics: [
      {
        title: "Product & Inventory Management",
        desc: "Organize products into categories → products → items. Each stock entry is linked to a supplier invoice. Perform stocktaking, track shortages, and analyze product movement.",
      },
      {
        title: "Sales Invoices",
        desc: "Create sales invoices (cash, credit, or installment). Manage returns, print invoices, and track customer balances automatically.",
      },
      {
        title: "Customer Management",
        desc: "Register customers with full details, track debts, and consolidate all invoices per customer into unified statements.",
      },
      {
        title: "Supplier Management",
        desc: "Add suppliers and link them with purchases and invoices. Track payments, debts, and installment settlements.",
      },
      {
        title: "Expenses Tracking",
        desc: "Record irregular expenses such as rent, electricity, water, or salaries with full accounting integration.",
      },
      {
        title: "Permissions",
        desc: "Three levels of access: Employee (can create invoices & manage products), Supervisor (view all data without edits), and Owner (full control).",
      },
      {
        title: "Returns Handling",
        desc: "Process returns linked to invoices with automatic stock and accounting updates.",
      },
      {
        title: "Reports & Insights",
        desc: "Daily, monthly, and yearly reports showing sales, profits, expenses, and customer/supplier debts.",
      },
    ],
    used_technologies: [
      "Nest.ts",
      "TypeORM",
      "PostgreSQL",
      "Next.ts",
      "JWT Authentication",
      "Bcrypt",
      "Axios",
      "Day.js",
      "Material UI",
      "Tailwind CSS",
    ],
    links: [
      {
        title: "Backend Repository",
        url: "github.com/Abdullah-Belall/Accounting-Nest",
        branch: "master",
      },
      {
        title: "Frontend Repository",
        url: "github.com/Abdullah-Belall/Accounting-Next",
      },
    ],
    deployment: [
      {
        title: "Frontend",
        value: "Vercel",
      },
      {
        title: "Backend",
        value: "VPS (Ubuntu) - Hetzner",
      },
    ],
    images: [
      "stores/image1.png",
      "stores/image2.png",
      "stores/image3.png",
      "stores/image4.png",
      "stores/image5.png",
    ],
  },
  {
    id: "3",
    year: "2024",
    title: "Nile Guides Platform",
    clients: [],
    desc: `A modern tourism platform designed to seamlessly connect tourists with professional tour guides across Egypt. Tourists can post trip requests, explore available guides, and instantly book appointments with integrated Stripe-powered payments. The system features a powerful admin dashboard for monitoring bookings, managing users, and ensuring smooth operations. With its user-friendly interface and automated workflows, Nile Guides redefines how tourists discover authentic Egyptian experiences.`,
    important_topics: [
      {
        title: "Tourist Features",
        desc: "Tourists can create trip posts, browse guides, book tours, and pay securely online through Stripe.",
      },
      {
        title: "Tour Guide Features",
        desc: "Guides can showcase their profiles, manage bookings, and interact with tourists directly through the platform.",
      },
      {
        title: "Booking & Payments",
        desc: "Instant booking system with secure payments powered by Stripe, supporting multiple currencies and receipts.",
      },
      {
        title: "Admin Dashboard",
        desc: "Admins have full access to manage users, monitor activities, approve guides, and oversee financial transactions.",
      },
      {
        title: "Reports & Analytics",
        desc: "Comprehensive insights into bookings, revenue, guide performance, and platform growth metrics.",
      },
    ],
    used_technologies: [
      "Nest.ts",
      "TypeORM",
      "PostgreSQL",
      "Next.ts",
      "JWT Authentication",
      "Bcrypt",
      "Stripe",
      "Tailwind CSS",
    ],
    links: [
      {
        title: "Backend Repository",
        url: "github.com/Abdullah-Belall/Nile-Guides-Backend",
      },
      {
        title: "Frontend Repository",
        url: "github.com/Abdullah-Belall/Nile-Guides-Frontend",
      },
    ],
    deployment: [
      {
        title: "Frontend",
        value: "Vercel",
      },
      {
        title: "Backend",
        value: "Railway",
      },
    ],
    images: [],
  },
];
