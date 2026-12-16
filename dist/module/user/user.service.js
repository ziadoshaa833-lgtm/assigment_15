"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const database_reposatory_1 = require("../../common/database/reposatory/database.reposatory");
const user_model_1 = require("../../common/database/model/user.model");
const Erorr_exciptions_1 = require("../../common/exciption/Erorr.exciptions");
const mongoose_1 = require("mongoose");
const user_enum_1 = require("../../common/enums/user.enum");
class UserService {
    userreposatory;
    constructor() {
        this.userreposatory = new database_reposatory_1.DataBaseReposatory(user_model_1.usermodel);
    }
    async getMyProfile(id) {
        console.log("id", id);
        let client = await this.userreposatory.findById({ id });
        console.log(client);
        if (!client) {
            throw new Erorr_exciptions_1.NotfoundException("user not found");
        }
        return client;
    }
    async UpadteProfile(id, body) {
        let { name, email, age } = body;
        let user = await this.userreposatory.findByIdAndUpdate({ id, update: { name, email, age }, options: {} });
        console.log(user);
        if (!user) {
            throw new Erorr_exciptions_1.NotfoundException("user not found");
        }
        return user;
    }
    async followUser(userId, targetuser) {
        if (userId._id.toString() === targetuser) {
            throw new Erorr_exciptions_1.BadRequestException(" u Cannot follow yourself");
        }
        const user = await this.userreposatory.findById({ id: userId });
        const client = await this.userreposatory.findById({ id: targetuser });
        if (!client) {
            throw new Erorr_exciptions_1.BadRequestException("User not found");
        }
        if (user?.following?.includes(new mongoose_1.Types.ObjectId(targetuser))) {
            throw new Erorr_exciptions_1.BadRequestException("Already follwoing this user");
        }
        if (client.isprivate) {
            const existingReq = client.followRequest?.find((item) => {
                item.senderId.toString() === userId._id.toString();
            });
            if (existingReq) {
                throw new Erorr_exciptions_1.BadRequestException("follow request already sent ");
            }
            await this.userreposatory.findByIdAndUpdate({ id: targetuser, update: {
                    $addToSet: {
                        followRequest: {
                            senderId: userId._id,
                            status: user_enum_1.StatusEnum.pending
                        }
                    },
                } });
            return { status: "pending", message: "followed request send" };
        }
        await Promise.all([
            this.userreposatory.findByIdAndUpdate({ id: userId,
                update: { $addToSet: {
                        following: new mongoose_1.Types.ObjectId(targetuser)
                    } }
            }),
            this.userreposatory.findByIdAndUpdate({ id: userId,
                update: { $addToSet: {
                        followers: new mongoose_1.Types.ObjectId(userId)
                    } }
            })
        ]);
        return { status: "follwing", message: "user followed succesfully" };
    }
    async unfollowUser(userId, targetuser) {
        if (userId._id.toString() === targetuser) {
            throw new Erorr_exciptions_1.BadRequestException(" u Cannot follow yourself");
        }
        const user = await this.userreposatory.findById({ id: userId });
        const client = await this.userreposatory.findById({ id: targetuser });
        if (!client) {
            throw new Erorr_exciptions_1.BadRequestException("User not found");
        }
        const isFollowing = user?.following?.includes(new mongoose_1.Types.ObjectId(targetuser));
        if (!isFollowing) {
            throw new Erorr_exciptions_1.BadRequestException("u are not following this user");
        }
        await Promise.all([
            this.userreposatory.findByIdAndUpdate({ id: userId,
                update: { $pull: {
                        following: new mongoose_1.Types.ObjectId(targetuser)
                    } }
            }),
            this.userreposatory.findByIdAndUpdate({ id: userId,
                update: { $pull: {
                        followers: new mongoose_1.Types.ObjectId(userId)
                    } }
            })
        ]);
        return { status: "follwing", message: "user unfollowed succesfully" };
    }
    async searchUser(user, query, limit) {
        if (!query?.trim()) {
            return [];
        }
        const regex = new RegExp(query.trim(), "i");
        const users = await this.userreposatory.findall({ filter: {
                id: { $ne: user._id },
                $or: [{ name: regex },
                    { email: regex },
                ]
            },
            select: "-password",
            limit
        });
        return users;
    }
    async suggestionsUser(user) {
        const existuser = await this.userreposatory.findById({ id: user });
        const includes = [user,
            ...existuser?.following || [],
            ...existuser?.followers || []
        ];
        const users = await this.userreposatory.findall({ filter: {
                id: { $nin: includes },
            }
        });
        return users;
    }
}
exports.UserService = UserService;
const userservice = new UserService();
exports.default = userservice;
