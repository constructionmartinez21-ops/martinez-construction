export function adminAuth(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token || token !== process.env.ADMIN_TOKEN) {
    return res.status(403).json({ 
      error: 'Unauthorized: Admin access required' 
    });
  }
  
  next();
}
