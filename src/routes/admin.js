const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const { createClient } = require("@supabase/supabase-js");

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Admin authentication middleware
const adminAuthMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Missing or invalid Authorization header" });
    }

    const token = authHeader.split(" ")[1];
    


    // In adminAuthMiddleware
const { data: adminToken, error } = await supabase
  .from("tokens")
  .select("id")
  .eq("token", token)
  .eq("is_admin", true)
  .single();


    if (error || !adminToken) {
      return res.status(403).json({ error: "Unauthorized: Admin access required" });
    }

    console.log("Admin token validated:", adminToken.id);

    next();
  } catch (err) {
    console.error("Admin auth error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Create a new token
router.post("/tokens", adminAuthMiddleware, async (req, res) => {
  try {
    const { token, is_demo, rate_limit } = req.body;

    if (!token) {
      return res.status(400).json({ error: "Token is required" });
    }

    // Hash the token
    const hashedToken = await bcrypt.hash(token, 10);

    // Store in Supabase
    const { data, error } = await supabase
      .from("tokens")
      .insert([
        {
          token: hashedToken,
          is_demo: is_demo || false,
          rate_limit: is_demo ? rate_limit || 100 : null,
        },
      ])
      .select("id")
      .single();

    if (error) {
      console.error("Token creation error:", error);
      return res.status(500).json({ error: "Failed to create token" });
    }

    res.json({ message: "Token created successfully", token_id: data.id });
  } catch (err) {
    console.error("Token creation error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;