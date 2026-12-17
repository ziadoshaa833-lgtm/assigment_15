import mongoose from "mongoose";
import { Types } from "mongoose";
import { Icom } from "../../Interface/Icom.tnterface";





export const commentschema = new mongoose.Schema<Icom>({
    content: {
        type: String,
        required: true,
        trim: true
    },

    creatorId: {
        type: Types.ObjectId,
        ref: "user",
        required: true
    },

    postId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "post",
        required: true
    },

    replay: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "comment"
    }

}, { timestamps: true });

export const Commentmodel = mongoose.model<Icom>("comment", commentschema);