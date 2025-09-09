/**
 * Database Index Creation Script
 * Run this script to create performance indexes for MetaMeal database
 *
 * Usage: node scripts/create-indexes.js
 */

const mongoose = require("mongoose");
require("dotenv").config();

const createIndexes = async () => {
  try {
    // Connect to MongoDB
    const MONGODB_URI =
      process.env.MONGODB_URI || "mongodb://localhost:27017/metameal";
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    const db = mongoose.connection.db;

    // OPTIMIZATION: Create compound indexes for common queries

    // 1. Food collection indexes
    console.log("Creating Food collection indexes...");
    await db.collection("foods").createIndex({ user: 1, createdAt: -1 });
    await db.collection("foods").createIndex({ name: "text", course: 1 });
    await db.collection("foods").createIndex({ course: 1, createdAt: -1 });
    await db.collection("foods").createIndex({ categories: 1 });
    await db.collection("foods").createIndex({ tags: 1 });

    // 2. User collection indexes
    console.log("Creating User collection indexes...");
    await db.collection("users").createIndex({ email: 1 }, { unique: true });

    // 3. MealPlan collection indexes (if exists)
    console.log("Creating MealPlan collection indexes...");
    await db.collection("mealplans").createIndex({ user: 1, date: -1 });
    await db.collection("mealplans").createIndex({ user: 1, createdAt: -1 });

    console.log("✅ All indexes created successfully!");

    // Show current indexes
    const collections = ["foods", "users", "mealplans"];
    for (const collectionName of collections) {
      const indexes = await db.collection(collectionName).indexes();
      console.log(`\n📊 ${collectionName} indexes:`);
      indexes.forEach((index) => {
        console.log(
          `  - ${JSON.stringify(index.key)} ${index.unique ? "(unique)" : ""}`
        );
      });
    }
  } catch (error) {
    console.error("❌ Error creating indexes:", error);
  } finally {
    await mongoose.connection.close();
    console.log("\n🔒 Database connection closed");
  }
};

// Run the script
createIndexes();
