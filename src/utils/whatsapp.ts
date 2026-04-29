export const WHATS_APP_NUMBER = "+22953404414";

export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATS_APP_NUMBER.replace('+', '')}?text=${encodeURIComponent(message)}`;
};

export const getBookingMessage = (carName: string, price: number) => {
  return `Bonjour, je souhaite réserver la ${carName} (${price}€/jour). Pouvez-vous me confirmer la disponibilité à Cotonou ?`;
};
