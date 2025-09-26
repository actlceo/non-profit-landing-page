import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-e54ec6d3/health", (c) => {
  return c.json({ status: "ok" });
});

// Mentor signup endpoint
app.post("/make-server-e54ec6d3/mentor-signup", async (c) => {
  try {
    const body = await c.req.json();
    
    // Generate a unique key for this signup
    const signupId = `mentor_signup_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Store the mentor signup data
    await kv.set(signupId, {
      ...body,
      id: signupId,
      created_at: new Date().toISOString()
    });
    
    // Also increment a counter for total signups
    const currentCount = await kv.get('mentor_signup_count') || 0;
    await kv.set('mentor_signup_count', currentCount + 1);
    
    return c.json({ 
      success: true, 
      message: "Mentor signup recorded successfully",
      id: signupId 
    });
  } catch (error) {
    console.error('Error recording mentor signup:', error);
    return c.json({ 
      success: false, 
      message: "Failed to record mentor signup" 
    }, 500);
  }
});

// Get all mentor signups (for admin purposes)
app.get("/make-server-e54ec6d3/mentor-signups", async (c) => {
  try {
    const signups = await kv.getByPrefix('mentor_signup_');
    const count = await kv.get('mentor_signup_count') || 0;
    
    return c.json({ 
      success: true, 
      signups: signups,
      total_count: count
    });
  } catch (error) {
    console.error('Error fetching mentor signups:', error);
    return c.json({ 
      success: false, 
      message: "Failed to fetch mentor signups" 
    }, 500);
  }
});