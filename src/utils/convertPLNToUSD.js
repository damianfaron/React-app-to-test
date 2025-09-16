export const convertPLNToUSD = (PLN) => {
  if (PLN === undefined || PLN === '' || typeof PLN === 'string') {
    return NaN;
  }

  if (typeof PLN !== 'number') {
    return 'Error';
  }

  if (PLN < 0) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(0);
  }

  const PLNtoUSD = PLN / 3.5;

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  return formatter.format(PLNtoUSD).replace(/\u00a0/g, ' ');
};
