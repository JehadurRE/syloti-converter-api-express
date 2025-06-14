const { createClient } = require("@supabase/supabase-js");
const bcrypt = require("bcrypt");
require('dotenv').config();


const supabaseUrl = process.env.SUPABASE_URL;

// console.log("Supabase URL:", supabaseUrl); // Debugging line to check if the URL is set correctly
const supabaseKey = process.env.SUPABASE_ANON_KEY;
// console.log("Supabase Key:", supabaseKey); // Debugging line to check if the key is set correctly
const supabase = createClient(supabaseUrl, supabaseKey);

const authMiddleware = async (req, res, next) => {
  try {
    // Check for Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Missing or invalid Authorization header" });
    }

    const token = authHeader.split(" ")[1];

    console.log("Received token:", token); // Debugging line to check the received token
    // console.log(await bcrypt.hash(token, 10)); // Debugging line to check the hashed token
    // console.log(await bcrypt.hash('demo-token-123', 10)); // Debugging line to check the length of the hashed token
 


    // fetch token from supabase without using comapring and just colsole log
    const { data: tokens, error: fetchError } = await supabase
      .from("tokens")
      .select("id, token, is_demo, rate_limit");
    if (fetchError) {
      console.error("Error fetching tokens:", fetchError);
      return res.status(500).json({ error: "Failed to fetch tokens" });
    }
    console.log("Fetched tokens:", tokens); // Debugging line to check fetched tokens

    
    // // Fetch token from Supabase
    // const { data: tokenData, error: tokenError } = await supabase
    //   .from("tokens")
    //   .select("id, token, is_demo, rate_limit")
    //   .eq("token", await bcrypt.hash(token, 10)) // Compare hashed token
    //   .single();

    //   console.log("Token data:", tokenData); // Debugging line to check token data

    //   console.log("Token error:", tokenError); // Debugging line to check token error

    // if (tokenError || !tokenData) {
    //   return res.status(401).json({ error: "Invalid token" });
    // }





    // Find matching token
    let matchedToken = null;
    for (const storedToken of tokens) {
      const isMatch = await bcrypt.compare(token, storedToken.token);
      console.log("Comparing token with stored hash:", storedToken.token, "Match:", isMatch);
      if (isMatch) {
        matchedToken = storedToken;
        break;
      }
    }

    if (!matchedToken) {
      console.log("No matching token found");
      return res.status(401).json({ error: "Invalid token" });
    }

    console.log("Matched token:", matchedToken);











// Rate limiting for demo token
    if (matchedToken.is_demo) {
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

    //   console.log(await supabase.from("requests").select("*")); // Debugging line to check requests
      const { count, error: countError } = await supabase
        .from("requests")
        .select("*", { count: "exact" })
        .eq("token_id", matchedToken.id)
        .gte("timestamp", oneHourAgo);

      if (countError) {
        console.error("Count error:", countError);
        return res.status(500).json({ error: "Failed to check rate limit" });
      }

      console.log("Request count in last hour:", count);

      const limit = matchedToken.rate_limit || 100;
      const remaining = Math.max(0, limit - count);

      if (count >= limit) {
        return res.status(429).json({ error: "Rate limit exceeded", remaining: 0 });
      }

      // Log request
      const { error: insertError } = await supabase
        .from("requests")
        .insert([{ token_id: matchedToken.id }]);

      if (insertError) {
        console.error("Failed to log request:", insertError);
      }

      // Add remaining requests to response headers
      res.set("X-RateLimit-Limit", limit);
      res.set("X-RateLimit-Remaining", remaining);
    }

    // Attach token data to request
    req.tokenData = matchedToken;
    next();
  } catch (err) {
    console.error("Auth error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = authMiddleware;