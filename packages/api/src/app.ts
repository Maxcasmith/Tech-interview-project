import express, { type Application } from 'express'
import { registerRoutes } from '@middleware/Route/Route'
import { Container } from '@controllers/Container';
import './Controllers'

const port = 3000
const app: Application = express()

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*'); 
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

app.use(express.json());

const controllerInstances = Container.getControllerInstances();
registerRoutes(app, controllerInstances);

app.listen(port, () => {
  console.log('App listening on http://localhost:' + port)
})

export default app
