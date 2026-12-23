// Both games use the same test: vary one player's action and hold the
// other fixed. A hypothetical switch never changes the town ledger.
export function quantityPlan({a,cost,rival,own}) {
  const best = q => Math.max(0,(a-cost-2*q)/4)
  const price = (x,y) => Math.max(0,a-2*(x+y))
  const given = best(rival)
  const quantities = [own ?? given,rival]
  const unitPrice = price(...quantities)
  const players = quantities.map((quantity,i)=>{
    const other = quantities[1-i]
    const reply = best(other)
    const profit = (unitPrice-cost)*quantity
    const gain = (price(reply,other)-cost)*reply-profit
    return {quantity,profit,reply,gain:gain<1e-8?0:gain}
  })
  const eq = (a-cost)/6
  const joint = (a-cost)/8
  const max=Math.max(...quantities,3*eq)
  return {players,unitPrice,eq,joint,stable:players.every(p=>p.gain===0),
    combined:players[0].profit+players[1].profit,peak:8*joint*joint,
    // Include the vertex exactly for non-integral intercepts.
    curves:[[[0,best(0)],[2*best(0),0],[max,0]],[[best(0),0],[0,2*best(0)],[0,max]]]}
}

export function couponTable(fee) {
  const m=[[[400,400],[250,500-fee]],[[500-fee,250],[300-fee,300-fee]]]
  return m.map((row,i)=>row.map((pay,j)=>{
    const gains=[m[1-i][j][0]-pay[0],m[i][1-j][1]-pay[1]]
    return {pay,gains,bestA:gains[0]<=0,bestB:gains[1]<=0,row:i,col:j}
  }))
}
