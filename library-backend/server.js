const { ApolloServer } = require("@apollo/server");
const resolvers = require("./resolvers");
const typeDefs = require("./schema");
const jwt = require("jsonwebtoken");
const User = require("./models/user");
const cors = require("cors");
const express = require("express");
const http = require("http");
const { makeExecutableSchema } = require("@graphql-tools/schema");
const {
  ApolloServerPluginDrainHttpServer,
} = require("@apollo/server/plugin/drainHttpServer");
const { expressMiddleware } = require("@as-integrations/express5");
const { useServer } = require("graphql-ws/use/ws");
const { WebSocketServer } = require("ws");

async function getUserFromAuthHeader(auth) {
  if (!auth || !auth.startsWith("Bearer ")) return null;
  let decodedToken;
  try {
    decodedToken = jwt.verify(auth.substring(7), process.env.JWT_SECRET);
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return null;
    }
    throw error;
  }
  return User.findById(decodedToken.id);
}

async function startServer(port) {
  const app = express();
  const httpServer = http.createServer(app);
  const wsServer = new WebSocketServer({
    server: httpServer,
    path: "/",
  });

  const schema = makeExecutableSchema({ typeDefs, resolvers });
  const serverCleanup = useServer({ schema }, wsServer);

  const server = new ApolloServer({
    schema,
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
      {
        async serverWillStart() {
          return {
            async drainServer() {
              await serverCleanup.dispose();
            },
          };
        },
      },
    ],
  });

  await server.start();

  app.use(
    "/",
    cors(),
    express.json(),
    expressMiddleware(server, {
      context: async ({ req }) => {
        const auth = req.headers.authorization;
        const currentUser = await getUserFromAuthHeader(auth);
        return { currentUser };
      },
    }),
  );

  httpServer.listen(port, () => {
    console.log(`Server is now running on http://localhost:${port}`);
  });
}

module.exports = startServer;
