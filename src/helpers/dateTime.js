export const dateTimeConverter = (time) => {
    const totalTimeInMilliseconds = dateTimeInMilliseconds(time);
    const dateTime = new Date(new Date().setTime(totalTimeInMilliseconds));
    return dateTime;
}

export const dateTimeInMilliseconds = (time) => {
    const firstDateTime = (Number(time.split(":")[0] - 1) * 60 * 60 * 1000);
    const secondDateTime = (Number(time.split(":")[1]) * 60 * 1000);
    return firstDateTime + secondDateTime;
} 