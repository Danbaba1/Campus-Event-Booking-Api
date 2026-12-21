import { events } from '../event.js';

export const createEvent = (title, description, venue, startTime, endTime, totalSeats) => {
    const data = { title, description, venue, startTime, endTime, totalSeats };
    data.startTime = new Date(Date.now()).toString();
    data.endTime = new Date((endTime * 60 * 60 * 1000) + Date.now()).toString();

    events.push({
        title: data.title,
        description: data.description,
        venue: data.venue,
        startTime: data.startTime,
        endTime: data.endTime,
        totalSeats: data.totalSeats
    });
    return events;
}