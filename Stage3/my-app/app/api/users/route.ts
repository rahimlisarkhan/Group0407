import { NextResponse } from "next/server";

// ─────────────────────────────────────────────────────────────
// DB bağlantısı (nümunə)
// Real layihədə burada öz DB-ni import edəcəksən, məsələn:
//
// import { db } from "@/lib/db";
//
// `db` – Prisma, Mongoose, Drizzle və s. ola bilər.
// Bağlantı məlumatları .env faylından oxunur, məsələn:
//
// const dbUrl = process.env.DATABASE_URL;
// const dbPassword = process.env.DB_PASSWORD;
//
// Hələlik DB yoxdur, ona görə aşağıda sadə massivdən istifadə edirik.
// ─────────────────────────────────────────────────────────────

type User = {
  id: number;
  name: string;
  email: string;
};

// Müvəqqəti "DB" – server yenidən başlayanda sıfırlanır
const users: User[] = [
  { id: 1, name: "Ali", email: "ali@example.com" },
  { id: 2, name: "Leyla", email: "leyla@example.com" },
];

// GET /api/users – bütün istifadəçiləri qaytarır
export async function GET() {
  // DB ilə belə olardı:
  // const users = await db.user.findMany();

  return NextResponse.json(users);
}

// POST /api/users – yeni istifadəçi yaradır
export async function POST(request: Request) {
  const body = await request.json();
  const { name, email } = body;

  // Sadə validasiya
  if (!name || !email) {
    return NextResponse.json(
      { message: "name və email tələb olunur" },
      { status: 400 }
    );
  }

  // DB ilə belə olardı:
  // const newUser = await db.user.create({
  //   data: { name, email },
  // });

  const newUser: User = {
    id: users.length + 1,
    name,
    email,
  };
  users.push(newUser);

  return NextResponse.json(newUser, { status: 201 });
}
