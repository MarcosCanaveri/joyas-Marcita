import jwt from 'jsonwebtoken';
import 'dotenv/config';

const secret_key = process.env.JWT_SECRET_KEY;

export const authentication = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1]; // Assuming the token is sent in the Authorization header as "Bearer <token>"(401)
    if (!token) return res.sendStatus(401);
    jwt.verify(token, secret_key, (err) => {
        if (err) return res.sendStatus(403);
        next();
    });
};

/* token: 
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBnbWFpbC5jb20iLCJpYXQiOjE3OTYxNDgxMjAsImV4cCI6MTc5NjE1MTcyMH0.
JmUIdGEB3ooXv6zAINL-ccJ_cCRAUxB-Ug9uXnvV2Fw
*/

