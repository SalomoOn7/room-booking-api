import type { Request, Response } from "express";
import * as authService from "./auth.service";

export async function registerHandler(req: Request, res: Response) {
    const user = await authService.register(req.body);
    res.status(201).json({ data: { user } });
}

export async function loginHandler(req: Request, res: Response) {
    const result = await authService.login(req.body);
    res.json({ data: result });
}

export async function refreshHandler(req: Request, res: Response) {
    const tokens = await authService.refresh(req.body.refreshToken);
    res.json({ data: tokens });
}

export async function logoutHandler(req: Request, res: Response) {
    await authService.logout(req.body.refreshToken);
    res.status(204).send();
}

export async function meHandler(req: Request, res: Response) {
    const user = await authService.getProfile(req.user!.id);
    res.json({ data: { user } });
}