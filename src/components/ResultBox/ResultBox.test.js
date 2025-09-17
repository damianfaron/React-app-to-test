import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import ResultBox from './ResultBox';

describe('Component ResultBox', () => {
  it('should render without crashing', () => {
    render(<ResultBox from='PLN' to='USD' amount={100} />);
  });

  // PLN to USD
  // ======================
  const plnToUsdCases = [
    { amount: 100, expected: 'PLN 100.00 = $28.57' },
    { amount: 50, expected: 'PLN 50.00 = $14.29' },
    { amount: 200, expected: 'PLN 200.00 = $57.14' },
  ];
  for (const testCase of plnToUsdCases) {
    it('should render proper info about conversion PLN -> USD', () => {
      render(<ResultBox from='PLN' to='USD' amount={testCase.amount} />);
      const output = screen.getByTestId('output');
      expect(output).toHaveTextContent(testCase.expected);
    });
  }

  // USD to PLN
  // ==================
  const usdToPlnCases = [
    { amount: 100, expected: '$100.00 = PLN 350.00' },
    { amount: 50, expected: '$50.00 = PLN 175.00' },
    { amount: 200, expected: '$200.00 = PLN 700.00' },
  ];
  for (const testCase of usdToPlnCases) {
    it('should render proper info about conversion USD -> PLN', () => {
      render(<ResultBox from='USD' to='PLN' amount={testCase.amount} />);
      const output = screen.getByTestId('output');
      expect(output).toHaveTextContent(testCase.expected);
    });
  }

  // the same value
  // ================================
  const sameCurrencyCases = [
    {
      from: 'PLN',
      to: 'PLN',
      amount: 123,
      expected: 'PLN 123.00 = PLN 123.00',
    },
    { from: 'USD', to: 'USD', amount: 456, expected: '$456.00 = $456.00' },
  ];

  for (const testCase of sameCurrencyCases) {
    it('should render properly when from and to are the same', () => {
      render(
        <ResultBox
          from={testCase.from}
          to={testCase.to}
          amount={testCase.amount}
        />
      );
      const output = screen.getByTestId('output');
      expect(output).toHaveTextContent(testCase.expected);
    });
  }

  // wrong value
  // =======================================
  it('should render "Wrong value…" for negative amount', () => {
    render(<ResultBox from='PLN' to='USD' amount={-100} />);
    const output = screen.getByTestId('output');
    expect(output).toHaveTextContent('Wrong value…');
  });

  // render(<ResultBox from='PLN' to='USD' amount={100} />);
  // const output = screen.getByTestId('output');
  // expect(output).toHaveTextContent('PLN 100.00 = $28.57');
});
// });
