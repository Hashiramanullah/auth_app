import rateLimit from 'express-rate-limit';

export const authLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, 
  max: 25, 
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again after 1 minute.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});


export const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, 
  max: 100, 
  message: {
    success: false,
    message: 'Too many requests from this IP. Please try again after 1 minute.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

