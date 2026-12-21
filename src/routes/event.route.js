import express from 'express';
import { postEvent } from '../controllers/event.controller.js';

export const router = express.Router();

router.post('/events', postEvent);