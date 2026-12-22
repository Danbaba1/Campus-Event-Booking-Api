// import { events } from '../event.js';
import { dateTimeConverter } from '../helpers/dateTime.js';

const events = [];

export const createEvent = (title, description, venue, startTime, endTime, totalSeats) => {
    const data = { title, description, venue, startTime, endTime, totalSeats };
    data.startTime = dateTimeConverter(startTime);
    data.endTime = dateTimeConverter(endTime);

    const newEvent = {
        title: data.title,
        description: data.description,
        venue: data.venue,
        startTime: data.startTime.toLocaleTimeString(),
        endTime: data.endTime.toLocaleTimeString(),
        totalSeats: data.totalSeats
    };
    if (events.length !== 0) {
        for (let event of events) {
            if (event.startTime.split(":")[2].split(" ")[1] === 'AM' && newEvent.startTime.split(":")[2].split(" ")[1] === 'AM') {
                if (Number(event.startTime.split(":")[0]) < Number(newEvent.startTime.split(":")[0])) {
                    events.push(newEvent);
                    return newEvent;
                }
            }
            if (event.startTime.split(":")[2].split(" ")[1] === 'PM' && newEvent.startTime.split(":")[2].split(" ")[1] === 'PM') {
                if (Number(event.startTime.split(":")[0]) < Number(newEvent.startTime.split(":")[0])) {
                    events.push(newEvent);
                    return newEvent;
                }
            }
            if (event.startTime.split(":")[2].split(" ")[1] === 'AM' && newEvent.startTime.split(":")[2].split(" ")[1] === 'PM') {
                events.push(newEvent);
                return newEvent;
            } else {
                events.unshift(newEvent);
                return newEvent;
            }
        }
    }
    events.push(newEvent);
    return newEvent;
}

export const listUpcomingEvents = () => {
    for (let event of events) {
        if (event.endTime.split(":")[2].split(" ")[1] === 'AM' && new Date(Date.now()).toLocaleTimeString().split(":")[2].split(" ")[1] === 'AM') {
            if (Number(event.endTime.split(":")[0]) > Number(new Date(Date.now()).toLocaleTimeString().split(":")[0])) {
                return events;
            }
        }
        if (event.endTime.split(":")[2].split(" ")[1] === 'PM' && new Date(Date.now()).toLocaleTimeString().split(":")[2].split(" ")[1] === 'PM') {
            if (Number(event.endTime.split(":")[0]) > Number(new Date(Date.now()).toLocaleTimeString().split(":")[0])) {
                return events;
            }
        }
        if (event.endTime.split(":")[2].split(" ")[1] === 'PM' && new Date(Date.now()).toLocaleTimeString().split(":")[2].split(" ")[1] === 'AM') {
            return events;
        }
        if (event.endTime.split(":")[2].split(" ")[1] === 'AM' && new Date(Date.now()).toLocaleTimeString().split(":")[2].split(" ")[1] === 'PM') {
            return events;
        }
    }
}
