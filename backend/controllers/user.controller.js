import userModel from "../models/user.model.js";

export async function searchUsers(req, res){
    try {
        const { query } = req.query;

        // Pagination configuration
        const limit = 10;
        const page = Math.max(1, Number(req.query.page) || 1);

        if (!query || !query.trim()) {
            return res.status(400).json({
                message: "Search query is required"
            });
        }

        const search = query.trim();

        // Search filter
        const filter = {
            _id: { $ne: req.userId },
            $or: [
                { firstName: { $regex: search, $options: "i" } },
                { lastName: { $regex: search, $options: "i" } },
                { userName: { $regex: search, $options: "i" } }
            ]
        };

        // Fetch users
        const users = await userModel.find(filter)
            .select("_id firstName lastName userName")
            .sort({ firstName: 1, _id: 1 })
            .skip((page - 1) * limit)
            .limit(limit);

        return res.status(200).json({
            message: "Users fetched successfully",
            users,
            currentPage: page,
            hasMore: users.length === limit
        });

    } catch (error) {
        console.error("Search users error:", error);

        return res.status(500).json({
            message: "Failed to search users"
        });
    }
};