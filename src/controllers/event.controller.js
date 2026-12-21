import { createEvent } from '../services/event.service.js';

export const postEvent = (req, res) => {
    try {
        const { title, description, venue, startTime, endTime, totalSeats } = req.body;
        const event = createEvent(title, description, venue, startTime, endTime, totalSeats);
        return res.status(201).json({
            event
        });
    } catch (err) {
        return res.status(500).json({ err });
    }
}