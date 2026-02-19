import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';

import usersRouter from './routes/users.js';
import authRouter from './routes/auth.js';
import restaurantsRouter from './routes/restaurants.js';
import menusRouter from './routes/menus.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Swagger
const swaggerDocument = YAML.load(path.join(__dirname, '..', 'swagger', 'swagger.yaml'));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req,res)=>{
  res.json({message: 'FoodExpress API', docs: '/docs'});
});

app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/restaurants', restaurantsRouter);
app.use('/api/menus', menusRouter);

// 404
app.use((req,res)=>{
  res.status(404).json({error: 'Not Found'});
});

export default app;
