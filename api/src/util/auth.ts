import { Request, Response, NextFunction } from 'express';

export function basicAuth(req: Request, res: Response, next: NextFunction) {
  const user = process.env.PANEL_BASIC_USER ?? 'admin';
  const pass = process.env.PANEL_BASIC_PASS ?? 'admin';
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Basic ')) {
    res.set('WWW-Authenticate', 'Basic realm="panel"');
    return res.status(401).send('Auth required');
  }
  const decoded = Buffer.from(auth.split(' ')[1], 'base64').toString('utf-8');
  const [u, p] = decoded.split(':');
  if (u === user && p === pass) return next();
  res.set('WWW-Authenticate', 'Basic realm="panel"');
  return res.status(401).send('Invalid credentials');
}