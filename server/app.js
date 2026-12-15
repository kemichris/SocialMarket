import express from 'express'
import cors from 'cors'
import helmet from 'helmet';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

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