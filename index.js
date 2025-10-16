const express = require("express");
const bodyParser = require("body-parser");
const db = require("./db");
const verifyToken = require("./middleware/verifyToken");
const authRoutes = require('./routes/auth');
const swaggerUi = require('swagger-ui-express');
const fs = require('fs');

const userRoutes = require("./routes/user");
const workspacesRoutes = require("./routes/workspaces");
const collectionsRoutes = require("./routes/collections");
const requestsRoutes = require("./routes/requests");
const responsesRoutes = require("./routes/responses");
const environmentsRoutes = require("./routes/environments");
const variablesRoutes = require("./routes/variables");
const historyRoutes = require("./routes/history");
const workspaceMembersRoutes = require("./routes/workspace_members");

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());


app.use('/auth', authRoutes);


app.use("/user", verifyToken, userRoutes);
app.use('/workspaces', verifyToken, workspacesRoutes);
app.use('/collections', verifyToken, collectionsRoutes);
app.use('/requests', verifyToken, requestsRoutes);
app.use('/responses', verifyToken, responsesRoutes);
app.use('/environments', verifyToken, environmentsRoutes);
app.use('/variables', verifyToken, variablesRoutes);
app.use('/history', verifyToken, historyRoutes);
app.use('/workspace_members', verifyToken, workspaceMembersRoutes);


const swaggerDocument = JSON.parse(fs.readFileSync('./swagger.json', 'utf8'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => res.send('🚀 Postman Clone API running...'));
if (require.main === module) {
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
};

module.exports = app;
