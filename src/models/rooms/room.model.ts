import { Schema, model } from "mongoose";

export interface IRoom {
    name: string;
    description: string;
    capacity: number;
    pricePerHour: number;
    openTime: string;
    closeTime: string;
    facilities: string[];
    isActive: boolean;
}

const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

const roomSchema = new Schema<IRoom>(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        description: {
            type: String,
            trim: true,
        },
        capacity: {
            type: Number,
            required: true,
            min: 1,
        },
        pricePerHour: {
            type: Number,
            required: true,
            min: 0,
        },
        openTime: {
            type: String,
            required: true,
            match: TIME_REGEX,
            default: "08:00"
        },
        closeTime: {
            type: String,
            required: true,
            match: TIME_REGEX,
            default: "21:00"
        },
        facilities: {
            type: [String],
            default: [],
        },
        isActive: {
            type: Boolean,
            required: true
        },
    },
    { timestamps: true },
);

roomSchema.pre("validate", function () {
    if (this.openTime >= this.closeTime) {
        this.invalidate("closeTime", "closeTime must be later than openTime");
    }
});

export const Room = model<IRoom>("Room", roomSchema);