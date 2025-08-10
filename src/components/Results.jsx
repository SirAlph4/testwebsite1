import { calculateInvestmentResults, formatter } from "../util/investment";
export default function Results({ userInput }) {
  const input = {
    initialInvestment: userInput.initInvest,
    annualInvestment: userInput.annualInvest,
    expectedReturn: userInput.expectRet,
    duration: userInput.duration,
  };
  const firstInvestment = input.initialInvestment;
  const results = calculateInvestmentResults(input);
  return (
    <table id="result">
      <thead>
        <th>Year</th>
        <th>Investment Value</th>
        <th>Interest (Year)</th>
        <th>Total Interest</th>
        <th>Invested Capital</th>
      </thead>
      <tbody>
        {results.map((yearData) => {
          const totalInterest =
            yearData.valueEndOfYear -
            yearData.annualInvestment * yearData.year -
            firstInvestment;
          const totalInvest =
            yearData.year * yearData.annualInvestment + firstInvestment;

          return (
            <tr key={yearData.year}>
              <td>{yearData.year}</td>
              <td>{formatter.format(yearData.valueEndOfYear)}</td>
              <td>{formatter.format(yearData.interest)}</td>
              <td>{formatter.format(totalInterest)}</td>
              <td>{formatter.format(totalInvest)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
