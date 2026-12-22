import express from 'express';
import { postEvent, getAllEvents } from '../controllers/event.controller.js';

export const router = express.Router();

router.post('/events', postEvent);
router.get('/events', getAllEvents);