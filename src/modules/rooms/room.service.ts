import { Room } from "../../models/rooms/room.model";
import { AppError } from "../../utils/AppError";
import type { CreateRoomInput, UpdateRoomInput } from "./room.schema";

const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

function assertValidId(id: string) {
    if (!OBJECT_ID_REGEX.test(id)) throw new AppError("Room not found", 404)
}

export async function createRoom(input: CreateRoomInput) {
    return Room.create(input);
}

export async function listRooms() {
    return Room.find({ isActive: true }).sort({ name: 1 });
}

export async function getRoom(id: string) {
    assertValidId(id);
    const room = await Room.findOne({ _id: id, isActive: true });
    if (!room) throw new AppError("Room not found", 404);
    return room;
}

export async function updateRoom(id: string, input: UpdateRoomInput) {
    assertValidId(id);
    const room = await Room.findById(id);
    if (!room) throw new AppError("Room not found", 404);

    room.set(input);
    await room.save();
    return room;
}

export async function deactivateRoom(id: string) {
    assertValidId(id);
    const room = await Room.findByIdAndUpdate(id, { isActive: false });
    if (!room) throw new AppError("Room not found", 404);
}