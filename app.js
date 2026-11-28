// IC1 – COSC 2328 – Professor McCurry
// Implemented by: Sofia Garcia


require('dotenv').config();                              // NEW — IC19: read .env and load values into process.env
const express = require("express");                      // load the Express web framework
const path    = require("path");                         // built-in Node module for working with file paths
const app     = express();                               // create the Express application
const PORT    = process.env.PORT || 3000;               // NEW — IC19: use PORT from .env, fall back to 3000

app.use(express.json());                                 // NEW — IC20: parse JSON request bodies

app.use(express.urlencoded({ extended: true }));


const cookieParser = require('cookie-parser');     // ADD — not present yet
const session      = require('express-session');   // ADD — not present yet

// After existing app.use(express.json()) and app.use(express.urlencoded(...)):
app.use(cookieParser());                           // ADD — not present yet
app.use(session({                                  // ADD — not present yet
  secret: 'cosc2328-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 }
}));

app.use(express.static(path.join(__dirname, "public"))); // serve every file in public/ as a static file

// IC19 — mission status route
app.get('/ic19/status', (req, res) => {                  // NEW — IC19: GET route, responds with plain text
  res.send(`Mission Zone: ${process.env.MISSION_ZONE} | Alert Level: ${process.env.ALERT_LEVEL}`);
});

// IC19 — config route (returns JSON)
app.get('/ic19/config', (req, res) => {                  // NEW — IC19: GET route, responds with JSON
  res.json({
    zone:       process.env.MISSION_ZONE,
    alert:      process.env.ALERT_LEVEL,
    port:       PORT,
    serverTime: new Date().toISOString(),
  });
});



app.use('/ic20', require('./routes/ic20-routes'));        // NEW — IC20: mount the IC20 router

app.use("/ic22", require("./routes/ic22-routes"));        // NEW — IC22: mount the IC22 router


app.use('/hw9', require('./routes/hw9-routes'));  // NEW — HW9: mount hw9 router

app.use("/ic23", require("./routes/ic23-routes")); // NEW — IC23: mount the IC23 router

app.use('/hw10', require('./routes/hw10-routes'));  // NEW — HW10: mount hw10 router

app.use('/api/hw11', require('./routes/hw11-routes'));  // NEW — HW11


app.listen(PORT, "0.0.0.0", () =>                        // 0.0.0.0 makes the server reachable from the droplet
  console.log(`Running on http://localhost:${PORT}`)
);