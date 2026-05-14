require('dotenv').config({ path: __dirname + '/.env' });
const express = require('express');
const cors = require('cors');
const authroutes=require('./src/routes/authr');
const orgRoutes=require('./src/routes/organizations');
const flagRoutes=require('./src/routes/flags');

const app = express();

app.use(cors());
app.use(express.json());
app.use( '/api/auth',authroutes);
app.use('/api/orgs',orgRoutes);
app.use('/api/flags',flagRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port  ${PORT}`);
});

