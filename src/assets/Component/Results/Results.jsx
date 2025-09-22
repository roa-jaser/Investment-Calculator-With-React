//import calculateInvestmentResults from '../util/investment.js';
import calculateInvestmentResults   from "../../../util/investment";
import {formatter}   from "../../../util/investment";

export default function Results({ input }) {
    const resltsData=calculateInvestmentResults(input);
    const initialInvestment=resltsData[0].valueEndOfYear 
        -resltsData[0].interest 
        -resltsData[0].annualInvestment ;
    console.log(resltsData);
    return <table id='result'>
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Invistment Value </th>
                    <th> Interest(Year)</th>
                    <th> Total Interst</th>
                    <th>Invested Capital </th>
                </tr>   
            </thead>
            <tbody>
                {resltsData.map((yearData)=>{
                    const totalInterst=yearData.valueEndOfYear 
                    -yearData.annualInvestment*yearData.year
                    -initialInvestment;
                    const totalAmountInvested=yearData.valueEndOfYear -totalInterst;
                    return <tr key={yearData.year}>
                        <td>{yearData.year}</td>
                        <td>{formatter.format(yearData.valueEndOfYear)}</td>
                        <td>{formatter.format(yearData.interest)}</td>
                        <td>{formatter.format(totalInterst)}</td>
                        <td>{formatter.format(totalAmountInvested)}</td>
                    </tr>
                })}
            </tbody> 
    </table>; 
}