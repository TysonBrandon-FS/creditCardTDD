const creditC = (cardNumber) => {
  const str = String(cardNumber);
  if (str.length < 12 || str.length > 16) {
    return 'Invalid card length';
  }
  const hidden = str.slice(0, -4).replace(/\d/g, '*');
  const last4 = str.slice(-4);
  return hidden + last4;
};

module.exports = creditC;
