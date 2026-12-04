
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const connectDB = require("./config/db");

const createAdmin = async () => {
  try {
   
    await connectDB();

    const name = "sasilekha";
    const email = "sasilekhaks06@gmail.com";
    const password = "slekha1234";

    
    let user = await User.findOne({ email });

    if (user) {
     
      user.role = "admin";
      user.password = await bcrypt.hash(password, 10);
      await user.save();

      console.log("Existing account updated to admin.");
    } else {
      
      const hashedPassword = await bcrypt.hash(password, 10);

  
      user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "admin"
      });

      console.log("Admin account created successfully.");
    }

    console.log("Admin email:", email);
    console.log("Admin password:", password);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

createAdmin();
