import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import routes from './routes/index.routes.js';
import errorHandler from './middlewares/errorHandler.js';
import notFound from './middlewares/notFound.js';

const app = express();

app.use(helmet());

app.use(cors({
    origin: [
        'https://numlyvirtual.vercel.app',
        'http://localhost:5173',
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
        'Content-Type',
        'Authorization',
        'X-CSRF-Token',
        'X-Retry',
    ],
}));

app.use(cookieParser());
// app.use(express.json());
app.use(express.json({
    verify: (req, res, buf) => {
        req.rawBody = Buffer.from(buf);
    },
}));

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Numly API is running'
    });
});

/* ---------------- Health Check ---------------- */
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Numly API is running'
    });
});

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

export default app;