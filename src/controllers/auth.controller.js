import { generateToken } from '../utils/token-generator.js';
const default_user = { id: 1, email: 'admin@gmail.com', password: 123456 }; 

export async function login(req, res) {
    const { email, password } = req.body;
    // Simplified login logic - replace with actual authentication logic
    const user = { id: 1, email};
    if (email === default_user.email && password === default_user.password) {
        const token = generateToken(user);
        res.status(200).json({ token });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
}