import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
// import routes from './routes';
import { connect } from './config/index.js'; // database connectivity
import { compressionMiddleware } from './middleware/index.js';
import routes from './routes/index.js';
import { apiError, apiErrorHandler } from './utils/index.js';



const app = express();
const port = process.env.PORT || 4000;

dotenv.config();

app.use(express.json());

app.use(compressionMiddleware())
app.use(cors());
routes(app)

app.use(({ next }) => next(new apiError(404, 'Not found', 'server')))
app.use(apiErrorHandler)

async function connectServer() {
    try {
        connect();
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });

    } catch (err) {
        console.error('Error starting server:', err?.message);
    }
}

connectServer();
