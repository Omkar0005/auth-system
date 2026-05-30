import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // create permissions
  const permissions = ["READ_USERS", "WRITE_USERS", "DELETE_USERS"];

  for (const prem of permissions) {
    await prisma.permission.upsert({
      where: { name: prem },
      update: {},
      create: { name: prem },
    });
  }

  // create roles
  const adminRole = await prisma.role.upsert({
    where: { name: "ADMIN" },
    update: {},
    create: { name: "ADMIN" },
  });

  const userRole = await prisma.role.upsert({
    where: { name: "USER" },
    update: {},
    create: { name: "USER" },
  });

  // assign all permissions to admin
  const allPermissions = await prisma.permission.findMany();

  for (const prem of allPermissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: adminRole.id,
          permissionId: prem.id,
        },
      },

      update: {},
      create: {
        roleId: adminRole.id,
        permissionId: prem.id,
      },
    });
  }

  console.log("seeding done");
}

main().finally(() => prisma.$disconnect());
