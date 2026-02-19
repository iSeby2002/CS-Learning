const userService = require('../services/UserService');


class UserController {
    async getAllUsers(req, res) {
        try {
            const users = await userService.getUsers();
            return res.json(users);
        } catch (error) {
            console.error('Error fetching users:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async signUp(req, res) {
        try {
            const result = await userService.signUp(req.body);

            if (!result.success) {
                return res.status(400).json({ message: result.message });
            }

            return res.status(201).json({ message: result.message });
        } catch (error) {
            console.error('Error signing up user:', error);
            return res.status(500).json({ message: 'Internal server error.' });
        }
    }

    async signIn(req, res) {
        try {
            const result = await userService.signIn(req.body);

            if (!result.success) {
                return res.status(400).json({ message: result.message });
            }

            return res.status(201).json(result);
        } catch (error) {
            console.error('Error signing in user:', error);
            return res.status(500).json({ message: 'Internal server error.' });
        }
    }
}

module.exports = new UserController();
