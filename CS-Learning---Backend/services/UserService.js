const userRepository  = require('../repositories/UserRepository');
const UserDTO = require('../dtos/UserDTO');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth.config');


class UserService {
    async getUsers() {
        const users = await userRepository.findAll();
        return users.map(user => new UserDTO(user));
    }

    async signUp(userData) {
        const { name, email, password, confirmPassword, role, language } = userData;

        if (!name || !email || !password || !confirmPassword || !role || !language) {
            return { success: false, message: 'All fields are required.' };
        }

        if (password !== confirmPassword) {
            return { success: false, message: 'Confirm password do not match.' };
        }

        if (!(role === 'student' || role === 'professor')) {
            return { success: false, message: 'This role doesn\'t exist.' };
        }

        const existingUser = await userRepository.findByEmail(email);
        if (existingUser) {
            return { success: false, message: 'User using this email already exists!' };
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await userRepository.create({ name, email, password: hashedPassword, role, language });

        return { success: true, message: 'User created successfully.' };
    }

    async signIn(userData) {
        const { email, password } = userData;

        if (!email || !password ) {
            return { success: false, message: 'All fields are required.', user: null };
        }

        const existingUser = await userRepository.findByEmail(email);
        if (existingUser == null) {
            return { success: false, message: 'The email or password is incorrect.', user: null };
        }

        const validPassword = await bcrypt.compare(password, existingUser.password);
        if(!validPassword) {
            return { success: false, message: 'The email or password is incorrect.', user: null };
        }

        // Generating JWT
        const token = jwt.sign(
            { id: existingUser.id, role: existingUser.role },
            authConfig.secret,
            { expiresIn: authConfig.expiresIn }
        );
        return { success: true, message: 'Successfully signed in.', token, user: new UserDTO(existingUser) };
    }
}

module.exports = new UserService();
