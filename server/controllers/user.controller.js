import * as userServices from '../services/user.service.js'

// Get User Dashboard
export const getUserDashboard = async (req, res, next) => {
    try {
        const userId = req.user.id;

        const result = await userServices.getUserDashboard(userId);

        res.status(200).json({
            success: true,
            message: 'Dashboard data retrieved successfully',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};