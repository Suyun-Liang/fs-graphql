const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const resolvers = require("./resolvers");
const typeDefs = require("./schema");
const jwt = require("jsonwebtoken");
const User = require("./models/user");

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

function startServer(port) {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  startStandaloneServer(server, {
    listen: { port },
    context: async ({ req }) => {
      const auth = req.headers.authorization;
      const currentUser = await getUserFromAuthHeader(auth);
      return { currentUser };
    },
  }).then(({ url }) => {
    console.log(`Server ready at ${url}`);
  });
}

module.exports = startServer;
