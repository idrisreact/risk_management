export type Product={
    id:number,
    title:string;
    slug:string;
    price:number;
    description:string;
    catergory:Catergory;
    images:string[]

}

type Catergory ={
    id:number;
    name:string;
    image:string;
    slug:string
}


interface Position {
    symbol: string;
    quantity: number;
    price: number;
    sector: string;
  }
  
  interface RiskLimits {
    maxPositionValue: number;    // Max value per single position
    maxSectorExposure: number;   // Max total exposure per sector
    maxTotalExposure: number;    // Max total portfolio exposure
  }
  
  interface Trade {
    symbol: string;
    quantity: number;  // positive = buy, negative = sell
    price: number;
    sector: string;
  }

  interface Reasoning{ allowed: boolean; violations: string[] }

  const positions = [
    { symbol: "AAPL", quantity: 100, price: 150, sector: "Tech" },
    { symbol: "GOOGL", quantity: 50, price: 120, sector: "Tech" }
  ];
  
  const limits = {
    maxPositionValue: 20000,
    maxSectorExposure: 35000,
    maxTotalExposure: 50000
  };
  
  const trade = { symbol: "MSFT", quantity: 80, price: 200, sector: "Tech" };
  
  export function checkTradeCompliance(
    currentPositions: Position[],
    newTrade: Trade,
    limits: RiskLimits
  ): Reasoning {
    // Your implementation here





    const newPositions = applyTradeToPortfolio(currentPositions,newTrade);

    const positionLimits = checkPositionLimits(newPositions,limits.maxPositionValue);
    const maxSectorExposureLimit = checkMaxSectorExposure(newPositions,limits.maxSectorExposure)
    const maxTotalExposureLimit  = maxTotalExposure(newPositions,limits.maxTotalExposure)

    const possibleExposure = [
        ...positionLimits,
        ...maxSectorExposureLimit,
        ...maxTotalExposureLimit
    ]

    if(possibleExposure.length > 0){
        return{ allowed:false,violations:possibleExposure}
    }



    return{allowed:true,violations:[]}
  }

  const applyTradeToPortfolio = (currentPositions:Position[],newTrade:Trade)=>{

        const updatedPosition = [...currentPositions];

        const existingPosition = currentPositions.findIndex(position=>position.symbol === newTrade.symbol);

        if(existingPosition !== -1){

            const newQuantity = updatedPosition[existingPosition].quantity + newTrade.quantity

            if(newQuantity <0 && newTrade.quantity < 0){
                return updatedPosition
            }
            updatedPosition[existingPosition].quantity = newQuantity

            if(updatedPosition[existingPosition].quantity === 0){
                return updatedPosition.filter((_,index)=>index !== existingPosition);
            }
        }else{
            const newPosition:Position = {
                symbol:newTrade.symbol,
                quantity:newTrade.quantity,
                price:newTrade.price,
                sector:newTrade.sector
            }
            updatedPosition.push(newPosition)
         
        }

        return updatedPosition

  }


  const checkPositionLimits = (positions:Position[],limit:number):string[]=>{

    const violations = [];

    for(const position of positions){
        const value =Math.abs( position.quantity * position.price)
        if(value > limit) {
            violations.push(`Position ${position.symbol} exceeds violation limit of ${limit}`)
        }
    }


    return violations   

  }

  const checkMaxSectorExposure = (positions:Position[],limit:number):string[]=>{

        const violations:string[] = []

        const sectorPosition = positions.reduce((positionBySec,pos)=>{

            const value = Math.abs(pos.quantity * pos.price);
          
            const sector = pos.sector
            positionBySec[sector] = (positionBySec[sector] ||0) + value

            return positionBySec
        },{} as Record<string,number>)


        Object.keys(sectorPosition).forEach(key=>{
            const value = sectorPosition[key];
            if(value > limit){
                violations.push(`Sector ${key} exposure $${value} exceeds limit $${limit}`)
            }
        })



    return violations

  }

  const maxTotalExposure =(positions:Position[],limit:number):string[]=>{

    const violations:string[] =[]

    const totalExposure = positions.reduce((total,position)=>{
        const positonTotal = Math.abs(position.price * position.quantity);
        return total + positonTotal
    },0)

    if(totalExposure > limit){
        violations.push(`total exposure of $${totalExposure} is more than limit of ${limit}`)
    }
    return violations
  }

  checkTradeCompliance(positions,trade,limits)
  