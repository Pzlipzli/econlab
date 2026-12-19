import {order,yuan,ratio} from './money.js'
export const bondPrices=Object.freeze({intro:100,fiscal:99.06,monetary:100.96})
export function quotedBond(chapter='intro',quantity=80){const quote=order(bondPrices[chapter]??100,quantity),rate=10500/quote.priceCents-1;return Object.freeze({...quote,price:yuan(quote.priceCents),rate,proceeds:yuan(quote.amountCents),quantity,cost:quantity*100,gain:yuan(quote.amountCents-quantity*10000)})}
export const policyBondQuantity=24762
export const policyPurchase=quotedBond('monetary',policyBondQuantity)
export const equipmentLoanPrincipal=10000
export const loanRepayment=chapter=>yuan(ratio(equipmentLoanPrincipal*100,10500,quotedBond(chapter).priceCents))
