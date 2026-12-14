import { PrismaClient, Role } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding KhetConnect database...");

  // ─── 1. Admin user ───────────────────────────────────────────
  const adminPassword = await bcrypt.hash("Admin@123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@khetconnect.in" },
    update: {},
    create: {
      name: "Platform Admin",
      email: "admin@khetconnect.in",
      emailVerified: true,
      role: Role.ADMIN,
      isVerified: true,
      accounts: {
        create: {
          accountId: "admin@khetconnect.in",
          providerId: "credential",
          password: adminPassword,
        },
      },
    },
  });
  console.log("✅ Admin created:", admin.email);

  // ─── 2. Demo Farmer ──────────────────────────────────────────
  const farmerUser = await prisma.user.upsert({
    where: { phone: "+919876543210" },
    update: {},
    create: {
      name: "Ramesh Patil",
      phone: "+919876543210",
      phoneVerified: true,
      role: Role.FARMER,
      isVerified: true,
    },
  });

  // ─── 3. Demo Hotel ───────────────────────────────────────────
  const hotelUser = await prisma.user.upsert({
    where: { email: "procurement@tajpune.com" },
    update: {},
    create: {
      name: "Taj Hotel Pune",
      email: "procurement@tajpune.com",
      emailVerified: true,
      role: Role.HOTEL,
      isVerified: true,
    },
  });
  console.log("✅ Demo users created");

  // ─── 4. Collection Points ────────────────────────────────────
  const cp1 = await prisma.collectionPoint.upsert({
    where: { id: "cp-hadapsar" },
    update: {},
    create: {
      id: "cp-hadapsar",
      name: "Hadapsar Bus Stop",
      address: "Hadapsar Bus Stand, Pune - 411028",
      geoLat: 18.5018,
      geoLng: 73.9258,
      district: "Pune",
      minDispatchQty: 100,
      isActive: true,
    },
  });

  const cp2 = await prisma.collectionPoint.upsert({
    where: { id: "cp-swargate" },
    update: {},
    create: {
      id: "cp-swargate",
      name: "Swargate Bus Stand",
      address: "Swargate, Pune - 411042",
      geoLat: 18.4994,
      geoLng: 73.8581,
      district: "Pune",
      minDispatchQty: 100,
      isActive: true,
    },
  });

  const cp3 = await prisma.collectionPoint.upsert({
    where: { id: "cp-nashik-central" },
    update: {},
    create: {
      id: "cp-nashik-central",
      name: "Nashik Central Bus Stop",
      address: "Nashik Central Bus Station, Nashik - 422001",
      geoLat: 19.9975,
      geoLng: 73.7898,
      district: "Nashik",
      minDispatchQty: 80,
      isActive: true,
    },
  });
  console.log("✅ Collection points created");

  // ─── 5. Trucks ───────────────────────────────────────────────
  await prisma.truck.upsert({
    where: { plateNumber: "MH12AB1234" },
    update: {},
    create: {
      plateNumber: "MH12AB1234",
      driverName: "Suresh Kumar",
      driverPhone: "+919823456789",
      capacityKg: 2000,
      isActive: true,
    },
  });

  await prisma.truck.upsert({
    where: { plateNumber: "MH12CD5678" },
    update: {},
    create: {
      plateNumber: "MH12CD5678",
      driverName: "Vijay Shinde",
      driverPhone: "+919834567890",
      capacityKg: 1500,
      isActive: true,
    },
  });
  console.log("✅ Trucks created");

  // ─── 6. Commodities + Market Prices ──────────────────────────
  const commodities = [
    { name: "Tomato",     category: "Vegetable", unit: "kg",     minListingQty: 20,  marketPrice: 28,  imageUrl: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/tomato" },
    { name: "Onion",      category: "Vegetable", unit: "kg",     minListingQty: 50,  marketPrice: 22,  imageUrl: null },
    { name: "Potato",     category: "Vegetable", unit: "kg",     minListingQty: 50,  marketPrice: 18,  imageUrl: null },
    { name: "Wheat",      category: "Grain",     unit: "kg",     minListingQty: 100, marketPrice: 24,  imageUrl: null },
    { name: "Maize",      category: "Grain",     unit: "kg",     minListingQty: 100, marketPrice: 20,  imageUrl: null },
    { name: "Mango",      category: "Fruit",     unit: "dozen",  minListingQty: 10,  marketPrice: 120, imageUrl: null },
    { name: "Banana",     category: "Fruit",     unit: "dozen",  minListingQty: 20,  marketPrice: 40,  imageUrl: null },
    { name: "Cauliflower",category: "Vegetable", unit: "kg",     minListingQty: 20,  marketPrice: 32,  imageUrl: null },
    { name: "Cabbage",    category: "Vegetable", unit: "kg",     minListingQty: 20,  marketPrice: 15,  imageUrl: null },
    { name: "Soybean",    category: "Grain",     unit: "kg",     minListingQty: 100, marketPrice: 45,  imageUrl: null },
    { name: "Grapes",     category: "Fruit",     unit: "kg",     minListingQty: 20,  marketPrice: 80,  imageUrl: null },
    { name: "Pomegranate",category: "Fruit",     unit: "kg",     minListingQty: 20,  marketPrice: 90,  imageUrl: null },
  ];

  const createdCommodities: Record<string, string> = {};
  for (const c of commodities) {
    const existing = await prisma.commodity.upsert({
      where: { name: c.name },
      update: { marketPrice: c.marketPrice },
      create: {
        ...c,
        region: "Maharashtra",
      },
    });
    createdCommodities[c.name] = existing.id;

    // Seed price history (last 14 days)
    const basePrice = c.marketPrice;
    for (let i = 14; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const variation = (Math.random() - 0.5) * basePrice * 0.1; // ±5% daily variation
      await prisma.marketPriceSnapshot.create({
        data: {
          commodityId: existing.id,
          region: "Maharashtra",
          pricePerUnit: Math.max(basePrice * 0.8, basePrice + variation),
          source: "seeded",
          recordedAt: date,
        },
      });
    }
  }
  console.log("✅ Commodities + price history created");

  // ─── 7. Farmer Profile ───────────────────────────────────────
  const farmerProfile = await prisma.farmerProfile.upsert({
    where: { userId: farmerUser.id },
    update: {},
    create: {
      userId: farmerUser.id,
      village: "Jejuri",
      district: "Pune",
      state: "Maharashtra",
      geoLat: 18.2633,
      geoLng: 74.1551,
      collectionPointId: cp1.id,
      trustScore: 94,
      totalDeliveries: 18,
      successfulDeliveries: 17,
      qualityMismatchCount: 1,
      onTimePct: 94.4,
      complaintCount: 0,
    },
  });

  // ─── 8. Hotel Profile ────────────────────────────────────────
  const hotelProfile = await prisma.hotelProfile.upsert({
    where: { userId: hotelUser.id },
    update: {},
    create: {
      userId: hotelUser.id,
      businessName: "Taj Hotel Pune",
      gstNumber: "27AABCT1234Z1ZV",
      district: "Pune",
      state: "Maharashtra",
      deliveryAddress: "1, MG Road, Camp, Pune - 411001",
      geoLat: 18.5204,
      geoLng: 73.8567,
    },
  });
  console.log("✅ Farmer and hotel profiles created");

  // ─── 9. Demo Listing ─────────────────────────────────────────
  const tomatoId = createdCommodities["Tomato"];
  const demoListing = await prisma.listing.upsert({
    where: { id: "listing-demo-001" },
    update: {},
    create: {
      id: "listing-demo-001",
      farmerId: farmerProfile.id,
      commodityId: tomatoId,
      quantity: 200,
      pricePerUnit: 32,
      harvestDate: new Date(),
      description: "Fresh red tomatoes, Grade A. Harvested this morning from organic farm.",
      images: [
        "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800",
        "https://images.unsplash.com/photo-1558818498-28c1e002b655?w=800",
      ],
      videos: [],
      aiQualityScore: 92,
      aiQualityNotes: "High-quality tomatoes. Consistent color, no visible bruising.",
      status: "ACTIVE",
      collectionPointId: cp1.id,
    },
  });
  console.log("✅ Demo listing created");

  // ─── 10. Demo Hotel Requirement ──────────────────────────────
  await prisma.hotelRequirement.upsert({
    where: { id: "req-demo-001" },
    update: {},
    create: {
      id: "req-demo-001",
      hotelId: hotelProfile.id,
      commodityId: tomatoId,
      quantityNeeded: 100,
      targetPricePerUnit: 34,
      deliveryWindowStart: new Date(),
      deliveryWindowEnd: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      notes: "Need Grade A tomatoes for restaurant use.",
    },
  });

  // ─── 11. Demo Bid ────────────────────────────────────────────
  const bidExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min demo
  await prisma.bid.upsert({
    where: { id: "bid-demo-001" },
    update: {},
    create: {
      id: "bid-demo-001",
      listingId: demoListing.id,
      hotelId: hotelProfile.id,
      bidPricePerUnit: 34,
      quantity: 100,
      message: "We need Grade A tomatoes for our kitchen.",
      status: "PENDING",
      expiresAt: bidExpiresAt,
    },
  });
  console.log("✅ Demo requirement and bid created");

  // ─── 12. Additional farmer listings for matching demo ────────
  const onionId = createdCommodities["Onion"];
  await prisma.listing.upsert({
    where: { id: "listing-demo-002" },
    update: {},
    create: {
      id: "listing-demo-002",
      farmerId: farmerProfile.id,
      commodityId: onionId,
      quantity: 500,
      pricePerUnit: 24,
      harvestDate: new Date(),
      description: "Large red onions from Nashik region.",
      images: [
        "https://images.unsplash.com/photo-1508747703725-719777637510?w=800",
      ],
      videos: [],
      aiQualityScore: 88,
      aiQualityNotes: "Good quality onions. Minor surface discoloration on 2% of sample.",
      status: "ACTIVE",
      collectionPointId: cp1.id,
    },
  });

  console.log("✅ Additional listings created");
  console.log("\n🎉 Seed complete! Demo credentials:");
  console.log("   Admin:  admin@khetconnect.in  /  Admin@123");
  console.log("   Farmer: +919876543210  (OTP: 123456 in demo mode)");
  console.log("   Hotel:  procurement@tajpune.com  (OTP: 123456 in demo mode)");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
