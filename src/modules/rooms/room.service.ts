import { Room } from "../../models/rooms/room.model";
import { AppError } from "../../utils/AppError";
import type { CreateRoomInput, UpdateRoomInput, ListRoomsQuery } from "./room.schema";

const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

function assertValidId(id: string) {
    if (!OBJECT_ID_REGEX.test(id)) throw new AppError("Room not found", 404)
}

function escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function createRoom(input: CreateRoomInput) {
    return Room.create(input);
}

export async function listRooms(query: ListRoomsQuery) {
    const { search, capacity, minPrice, maxPrice, facilities, sort, page, limit } = query;

    const price = {
        ...(minPrice !== undefined ? { $gte: minPrice } : {}),
        ...(maxPrice !== undefined ? { $lte: maxPrice } : {}),
    };

    const filter = {
        isActive: true,
        ...(search ? { name: { $regex: escapeRegex(search), $options: "i" } } : {}),
        ...(capacity !== undefined ? { capacity: { $gte: capacity } } : {}),
        ...(Object.keys(price).length > 0 ? { pricePerHour: price } : {}),
        ...(facilities
            ? { facilities: { $all: facilities.map((f) => new RegExp(`^${escapeRegex(f)}$`, "i")) } }
            : {}),
    };

    const direction = sort.startsWith("-") ? -1 : 1;
    const field = sort.replace(/^-/, "");

    const [rooms, total] = await Promise.all([
        Room.find(filter)
            .sort({ [field]: direction, _id: 1 })
            .skip((page - 1) * limit)
            .limit(limit),
        Room.countDocuments(filter),
    ]);

    return {
        rooms,
        meta: { total, page, limit, totalPages: Math.ceil(total / limit), }
    };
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