import { events } from '../event.js';
import { dateTimeConverter } from '../helpers/dateTime.js';

export const createEvent = (title, description, venue, startTime, endTime, totalSeats) => {
    const data = { title, description, venue, startTime, endTime, totalSeats };
    data.startTime = dateTimeConverter(startTime);
    data.endTime = dateTimeConverter(endTime);

    const event = {
        title: data.title,
        description: data.description,
        venue: data.venue,
        startTime: data.startTime.toLocaleTimeString(),
        endTime: data.endTime.toLocaleTimeString(),
        totalSeats: data.totalSeats
    };
    events.push(event);
    return event;
}
