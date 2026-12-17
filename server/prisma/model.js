import { db } from './db.js';

export const User = db.orm.public.User;
export const Role = db.orm.public.Role;
export const RefreshToken = db.orm.public.RefreshToken;

