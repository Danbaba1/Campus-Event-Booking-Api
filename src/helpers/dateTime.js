export const dateTimeConverter = (time) => {
    const firstDateTime = (Number(time.split(":")[0] - 1) * 60 * 60 * 1000);
    const secondDateTime = (Number(time.split(":")[1]) * 60 * 1000);
    const dateTime = new Date(new Date().setTime(firstDateTime + secondDateTime));
    return dateTime;
}