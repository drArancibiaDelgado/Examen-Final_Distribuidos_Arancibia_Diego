const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Query {
    hola: String
  }
`);

const root = {
  hola: () => 'Servidor GraphQL funcionando',
};

const app = express();
app.use('/graphql', graphqlHTTP({
  schema,
  rootValue: root,
  graphiql: true,
}));

app.listen(4000, () => {
  console.log('Servidor corriendo en http://localhost:4000/graphql');
});