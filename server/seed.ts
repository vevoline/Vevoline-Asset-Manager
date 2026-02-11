
import "dotenv/config";
import { db } from "./db";
import { users, leads, clients, clientServices, CalendarEvent, transactions, payrollPayments, employeeSalaries, employees, goals, type InsertClientService } from "@shared/schema";
import { hashPassword, roleDefaultPermissions } from "./auth";
import { eq } from "drizzle-orm";

const initialEmployees = [
  {
    id: "emp-1",
    name: "أحمد علي",
    nameEn: "Ahmed Ali",
    email: "ahmed@vevoline.com",
    role: "Sales Representative",
    roleAr: "مندوب مبيعات",
    department: "Sales",
    salaryType: "monthly",
    salaryAmount: 2000,
    salaryCurrency: "USD",
    startDate: "2025-01-01",
    isActive: true,
  },
  {
    id: "emp-2",
    name: "سارة محمد",
    nameEn: "Sara Mohamed",
    email: "sara@vevoline.com",
    role: "Account Manager",
    roleAr: "مدير حسابات",
    department: "Management",
    salaryType: "monthly",
    salaryAmount: 2500,
    salaryCurrency: "USD",
    startDate: "2025-02-01",
    isActive: true,
  },
  {
    id: "emp-3",
    name: "محمد محمود",
    nameEn: "Mohamed Mahmoud",
    email: "mohamed@vevoline.com",
    role: "Senior Developer",
    roleAr: "مطور برمجيات كبار",
    department: "Development",
    salaryType: "monthly",
    salaryAmount: 3500,
    salaryCurrency: "USD",
    startDate: "2024-06-01",
    isActive: true,
  },
  {
    id: "emp-4",
    name: "فاطمة أحمد",
    nameEn: "Fatima Ahmed",
    email: "fatima@vevoline.com",
    role: "Sales Representative",
    roleAr: "مندوب مبيعات",
    department: "Sales",
    salaryType: "monthly",
    salaryAmount: 1800,
    salaryCurrency: "USD",
    startDate: "2025-03-01",
    isActive: true,
  },
  {
    id: "emp-5",
    name: "خالد حسن",
    nameEn: "Khaled Hassan",
    email: "khaled@vevoline.com",
    role: "Project Manager",
    roleAr: "مدير مشروع",
    department: "Management",
    salaryType: "monthly",
    salaryAmount: 3000,
    salaryCurrency: "USD",
    startDate: "2024-11-01",
    isActive: true,
  },
  {
    id: "emp-6",
    name: "نور علي",
    nameEn: "Noor Ali",
    email: "noor@vevoline.com",
    role: "UI/UX Designer",
    roleAr: "مصمم واجهات",
    department: "Design",
    salaryType: "monthly",
    salaryAmount: 2200,
    salaryCurrency: "USD",
    startDate: "2025-01-15",
    isActive: true,
  },
  {
    id: "emp-7",
    name: "ياسين عمر",
    nameEn: "Yassin Omar",
    email: "yassin@vevoline.com",
    role: "Content Creator",
    roleAr: "صانع محتوى",
    department: "Content",
    salaryType: "monthly",
    salaryAmount: 1500,
    salaryCurrency: "USD",
    startDate: "2025-02-15",
    isActive: true,
  },
];

const initialLeads = [
  {
    id: "lead-1",
    name: "شركة التقنية المتقدمة",
    email: "info@advtech.com",
    phone: "+90 532 111 2233",
    company: "Advanced Tech Co.",
    country: "turkey",
    source: "website",
    stage: "proposal_sent",
    dealValue: 15000,
    dealCurrency: "USD",
    notes: "مهتمون بخدمات السوشيال ميديا",
    negotiatorId: "emp-1",
    createdAt: new Date("2026-01-15"),
  },
  {
    id: "lead-2",
    name: "مؤسسة النور",
    email: "contact@alnoor.sa",
    phone: "+966 50 123 4567",
    company: "Al-Noor Foundation",
    country: "saudi",
    source: "referral",
    stage: "new",
    dealValue: 8000,
    dealCurrency: "SAR",
    notes: "يحتاجون موقع إلكتروني",
    negotiatorId: "emp-2",
    createdAt: new Date("2026-01-20"),
  },
  {
    id: "lead-3",
    name: "متجر الأناقة",
    email: "sales@elegance.ae",
    phone: "+971 4 555 6789",
    company: "Elegance Store",
    country: "uae",
    source: "instagram",
    stage: "negotiation",
    dealValue: 25000,
    dealCurrency: "USD",
    notes: "يريدون تطبيق موبايل + موقع",
    negotiatorId: "emp-4",
    createdAt: new Date("2026-01-10"),
  },
  {
    id: "lead-4",
    name: "شركة الأمل للاستشارات",
    email: "info@alamal.com",
    phone: "+90 532 888 9999",
    company: "Al-Amal Consulting",
    country: "turkey",
    source: "ads",
    stage: "won",
    dealValue: 12000,
    dealCurrency: "USD",
    notes: "تم التحويل لعميل",
    negotiatorId: "emp-1",
    createdAt: new Date("2026-01-05"),
  },
  {
    id: "lead-5",
    name: "مجموعة السلام التجارية",
    email: "sales@alsalam.sa",
    phone: "+966 55 444 3333",
    company: "Al-Salam Trading",
    country: "saudi",
    source: "referral",
    stage: "won",
    dealValue: 18000,
    dealCurrency: "SAR",
    notes: "عميل جديد",
    negotiatorId: "emp-2",
    createdAt: new Date("2026-01-12"),
  },
  {
    id: "lead-6",
    name: "مطعم الفخامة",
    email: "info@alfakhama.ae",
    phone: "+971 4 222 1111",
    company: "Al-Fakhama Restaurant",
    country: "uae",
    source: "instagram",
    stage: "contacted",
    dealValue: 9000,
    dealCurrency: "USD",
    notes: "يحتاجون سوشيال ميديا",
    negotiatorId: "emp-4",
    createdAt: new Date("2026-01-18"),
  },
  {
    id: "lead-7",
    name: "شركة المستقبل العقارية",
    email: "info@future-realty.com",
    phone: "+90 532 777 6666",
    company: "Future Realty",
    country: "turkey",
    source: "website",
    stage: "proposal_sent",
    dealValue: 20000,
    dealCurrency: "TRY",
    notes: "موقع + تطبيق",
    negotiatorId: "emp-1",
    createdAt: new Date("2025-12-15"),
  },
  {
    id: "lead-8",
    name: "متجر الزهور",
    email: "sales@flowers.sa",
    phone: "+966 50 111 2222",
    company: "Flowers Shop",
    country: "saudi",
    source: "referral",
    stage: "won",
    dealValue: 7000,
    dealCurrency: "SAR",
    notes: "تم التحويل",
    negotiatorId: "emp-2",
    createdAt: new Date("2025-12-10"),
  },
  {
    id: "lead-9",
    name: "شركة الإنجاز",
    email: "info@achievement.ae",
    phone: "+971 4 333 4444",
    company: "Achievement Co.",
    country: "uae",
    source: "ads",
    stage: "lost",
    dealValue: 15000,
    dealCurrency: "USD",
    notes: "اختاروا منافس",
    negotiatorId: "emp-4",
    createdAt: new Date("2025-12-20"),
  },
];

const initialClients = [
  {
    id: "client-1",
    name: "شركة الإبداع الرقمي",
    email: "hello@digitalcreativity.com",
    phone: "+90 535 222 3344",
    company: "Digital Creativity LLC",
    country: "turkey",
    source: "referral",
    status: "active",
    createdAt: new Date("2025-11-01"),
    salesOwnerId: "emp-1",
    assignedManagerId: "emp-3",
    salesOwners: ["emp-1"],
    assignedStaff: ["emp-3", "emp-5"],
    services: [
      {
        id: "svc-1",
        serviceType: "social_media",
        serviceName: "إدارة حسابات السوشيال ميديا",
        serviceNameEn: "Social Media Management",
        startDate: "2026-01-01",
        dueDate: "2026-06-30",
        price: 3500,
        currency: "USD",
        status: "in_progress",
        assignedTo: "أحمد",
        serviceAssignees: ["emp-6", "emp-7"],
        mainPackageId: "main-pkg-1",
      },
      {
        id: "svc-2",
        serviceType: "website",
        serviceName: "تطوير موقع إلكتروني",
        serviceNameEn: "Website Development",
        startDate: "2025-12-01",
        dueDate: "2026-02-28",
        price: 8000,
        currency: "USD",
        status: "in_progress",
        assignedTo: "محمد",
        serviceAssignees: ["emp-3"],
        mainPackageId: "main-pkg-2",
      },
    ],
  },
  {
    id: "client-2",
    name: "مطعم الشرق",
    email: "info@alsharq-restaurant.com",
    phone: "+90 532 444 5566",
    company: "Al-Sharq Restaurant",
    country: "saudi",
    source: "ads",
    status: "completed",
    createdAt: new Date("2025-10-15"),
    salesOwnerId: "emp-1",
    assignedManagerId: "emp-2",
    salesOwners: ["emp-1", "emp-2"],
    assignedStaff: ["emp-6"],
    services: [
      {
        id: "svc-3",
        serviceType: "social_media",
        serviceName: "Social Media – Gold",
        serviceNameEn: "Social Media – Gold",
        startDate: "2026-01-01",
        dueDate: "2026-01-31",
        price: 2000,
        currency: "USD",
        status: "completed",
        assignedTo: "سارة",
        serviceAssignees: ["emp-6", "emp-7"],
        mainPackageId: "main-pkg-1",
      },
      {
        id: "svc-4",
        serviceType: "branding",
        serviceName: "Logo / Branding",
        startDate: "2026-01-05",
        dueDate: "2026-01-10",
        price: 4500,
        currency: "TRY",
        status: "completed",
        assignedTo: "سارة",
        serviceAssignees: ["emp-6"],
        mainPackageId: "main-pkg-3",
      },
    ],
  },
  {
    id: "client-3",
    name: "متجر الملابس العصرية",
    email: "contact@modernfashion.sa",
    phone: "+966 55 777 8899",
    company: "Modern Fashion",
    country: "saudi",
    source: "website",
    status: "active",
    createdAt: new Date("2025-12-01"),
    salesOwnerId: "emp-4",
    assignedManagerId: "emp-5",
    salesOwners: ["emp-4"],
    assignedStaff: ["emp-5", "emp-3"],
    services: [
      {
        id: "svc-5",
        serviceType: "app",
        serviceName: "تطبيق متجر إلكتروني",
        serviceNameEn: "E-commerce App",
        startDate: "2026-01-01",
        dueDate: "2026-04-30",
        price: 35000,
        currency: "SAR",
        status: "in_progress",
        assignedTo: "خالد",
        serviceAssignees: ["emp-3", "emp-5"],
        mainPackageId: "main-pkg-5",
      },
    ],
  },
];

async function seed() {
  console.log("🌱 Starting seed process...");

  // 1. Seed Admin User
  try {
    const existingAdmin = await db.select().from(users).where(eq(users.email, "admin@vevoline.com"));
    if (existingAdmin.length === 0) {
      const password = await hashPassword("Admin@123");
      await db.insert(users).values({
        email: "admin@vevoline.com",
        password,
        name: "Admin User",
        role: "admin",
        permissions: roleDefaultPermissions.admin,
        isActive: true,
      });
      console.log("✅ Admin user seeded.");
    } else {
      console.log("ℹ️ Admin user already exists.");
    }
  } catch (error) {
    console.error("❌ Error seeding admin user:", error);
  }

  // 1.5. Seed Employees
  try {
    const existingEmployees = await db.select().from(employees);
    if (existingEmployees.length === 0) {
      await db.insert(employees).values(initialEmployees);
      console.log(`✅ Seeded ${initialEmployees.length} employees.`);
      
      // Also seed initial salary configs for these employees
      const salaryInserts = initialEmployees.map(emp => ({
        employeeId: emp.id,
        amount: emp.salaryAmount || 0,
        currency: emp.salaryCurrency || "USD",
        effectiveDate: emp.startDate,
        type: "basic"
      }));
      
      await db.insert(employeeSalaries).values(salaryInserts);
      console.log(`✅ Seeded ${salaryInserts.length} employee salary configurations.`);
    } else {
      console.log("ℹ️ Employees table not empty, skipping seed.");
    }
  } catch (error) {
    console.error("❌ Error seeding employees:", error);
  }

  // 2. Seed Leads
  try {
    const existingLeads = await db.select().from(leads);
    if (existingLeads.length === 0) {
      await db.insert(leads).values(initialLeads);
      console.log(`✅ Seeded ${initialLeads.length} leads.`);
    } else {
      console.log("ℹ️ Leads table not empty, skipping seed.");
    }
  } catch (error) {
    console.error("❌ Error seeding leads:", error);
  }

  // 3. Seed Clients & Services
  try {
    const existingClients = await db.select().from(clients);
    if (existingClients.length === 0) {
      for (const clientData of initialClients) {
        // Separate services from client data
        const { services, ...clientFields } = clientData;
        
        // Insert client
        const [insertedClient] = await db.insert(clients).values(clientFields).returning();
        
        // Insert services
        if (services && services.length > 0) {
          const serviceInserts = services.map(s => ({
            id: s.id,
            clientId: insertedClient.id,
            mainPackageId: s.mainPackageId,
            serviceName: s.serviceName,
            serviceNameEn: s.serviceNameEn || s.serviceName,
            startDate: s.startDate,
            endDate: s.dueDate, // Mapping dueDate to endDate
            price: s.price,
            currency: s.currency,
            status: s.status,
            executionEmployeeIds: s.serviceAssignees,
            // salesEmployeeId: not in seed data explicitly, but maybe salesOwnerId from client?
          }));
          
          await db.insert(clientServices).values(serviceInserts);
        }
      }
      console.log(`✅ Seeded ${initialClients.length} clients and their services.`);
    } else {
      console.log("ℹ️ Clients table not empty, skipping seed.");
    }
  } catch (error) {
    console.error("❌ Error seeding clients:", error);
  }

  console.log("✨ Seed process completed.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Fatal error in seed script:", err);
  process.exit(1);
});
