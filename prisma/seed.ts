import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function main() {
  // 1. Clean the database
  // Using try-catch individually to ignore errors if tables are already empty
  try { await prisma.order.deleteMany(); } catch (e) {}
  try { await prisma.customer.deleteMany(); } catch (e) {}
  try { await prisma.restaurant.deleteMany(); } catch (e) {}

  console.log("Deleted old data...");

  // 2. Create 3 Customers
  const c1 = await prisma.customer.create({ data: { name: 'Alice Johnson', phoneNumber: '08123456789' } });
  const c2 = await prisma.customer.create({ data: { name: 'Bob Smith', phoneNumber: '08987654321' } });
  const c3 = await prisma.customer.create({ data: { name: 'Charlie Brown', phoneNumber: '081122334455' } });

  console.log("Created 3 Customers...");

  // 3. Create 3 Restaurants
  const r1 = await prisma.restaurant.create({ 
      data: { name: 'Burger King', description: 'Flame-grilled burgers', isOpen: true } 
  });
  const r2 = await prisma.restaurant.create({ 
      data: { name: 'Sushi Tei', description: 'Authentic Japanese Sushi', isOpen: true } 
  });
  const r3 = await prisma.restaurant.create({ 
      data: { name: 'Midnight Coffee', description: 'Late night coffee shop', isOpen: false } 
  });

  console.log("Created 3 Restaurants...");

  // 4. Create 5 Orders (Study Case Logic)
  await prisma.order.create({ data: { customerId: c1.id, restaurantId: r1.id, itemAmount: 2, eta: 30 } });
  await prisma.order.create({ data: { customerId: c2.id, restaurantId: r2.id, itemAmount: 1, eta: 20 } });
  await prisma.order.create({ data: { customerId: c3.id, restaurantId: r1.id, itemAmount: 5, eta: 60 } });
  await prisma.order.create({ data: { customerId: c1.id, restaurantId: r2.id, itemAmount: 10, eta: 110 } });
  await prisma.order.create({ data: { customerId: c2.id, restaurantId: r3.id, itemAmount: 3, eta: 40 } });

  console.log("Created 5 Orders...");
}

// Fixed Error Handling (No 'process.exit' needed)
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    // throwing the error automatically exits the script with code 1
    throw e;
  });