// Simple in-memory booking store shared across screens
let bookings = [];
let listeners = [];

export const addBooking = (booking) => {
  const newBooking = {
    ...booking,
    id: 'BK' + Date.now().toString(36).toUpperCase(),
    bookedAt: new Date().toISOString(),
    status: 'confirmed',
  };
  bookings = [newBooking, ...bookings];
  listeners.forEach(fn => fn(bookings));
  return newBooking;
};

export const getBookings = () => [...bookings];

export const subscribe = (fn) => {
  listeners.push(fn);
  return () => {
    listeners = listeners.filter(l => l !== fn);
  };
};
