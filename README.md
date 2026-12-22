# Project Title

A campus event booking API

# Project Description

A small backend API for booking seats at campus events

## How to run it

- Clone repository `git clone https://github.com/Danbaba1/Campus-Event-Booking-Api.git`
- Install dependencies `npm install`
- Start server `npm run dev`

## Example Request

POST /api/events

```
{
    "title": "Unilag Treat",
    "description": "A get together at noon",
    "venue": "Unilag guest house",
    "startTime": "02:00",
    "endTime": "06:00",
    "totalSeats": 34
}
```

## Where I got stuck

- listupcoming events service function
- Returning only events that have not ended yet
