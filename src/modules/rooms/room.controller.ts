import type { Request, Response } from "express";
import * as roomService from "./room.service";
import { listRoomsQuerySchema } from "./room.schema";

export async function createRoomHandler(req: Request, res: Response) {
    const room = await roomService.createRoom(req.body);
    res.status(201).json({ data: { room } });
}

export async function listRoomsHandler(req: Request, res: Response) {
    const query = listRoomsQuerySchema.parse(req.query);
    const { rooms, meta } = await roomService.listRooms(query);
    res.json({ data: { rooms }, meta });
}

export async function getRoomHandler(req: Request<{ id: string }>, res: Response) {
    const room = await roomService.getRoom(req.params.id);
    res.json({ data: { room } })
}

export async function updateRoomHandler(req: Request<{ id: string }>, res: Response) {
    const room = await roomService.updateRoom(req.params.id, req.body);
    res.json({ data: { room } });
}

export async function deleteRoomHandler(req: Request<{ id: string }>, res: Response) {
    await roomService.deactivateRoom(req.params.id);
    res.status(204).send();
}