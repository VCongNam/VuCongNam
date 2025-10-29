interface WalletBalance {
     currency: string;
     amount: number;
     blockchain: string; // Added missing blockchain property
   }
   
   interface FormattedWalletBalance {
     currency: string;
     amount: number;
     formatted: string;
     blockchain: string;
     priority: number;
   }
   
   type Blockchain = 'Osmosis' | 'Ethereum' | 'Arbitrum' | 'Zilliqa' | 'Neo';
   
   interface Props extends BoxProps {
     children?: React.ReactNode;
   }
   
   const WalletPage: React.FC<Props> = (props: Props) => {
     const { children, ...rest } = props;
     const balances = useWalletBalances();
     const prices = usePrices();
   
     // Memoize priority calculation for better performance
     const getPriority = useCallback((blockchain: Blockchain): number => {
       const priorityMap: Record<Blockchain, number> = {
         'Osmosis': 100,
         'Ethereum': 50,
         'Arbitrum': 30,
         'Zilliqa': 20,
         'Neo': 20,
       };
       return priorityMap[blockchain] ?? -99;
     }, []);
   
     // Single memoized computation that handles filtering, sorting, and formatting
     const processedBalances = useMemo(() => {
       return balances
         .filter((balance: WalletBalance) => {
           const priority = getPriority(balance.blockchain as Blockchain);
           return priority > -99 && balance.amount > 0; // Fixed logic: keep positive amounts
         })
         .sort((lhs: WalletBalance, rhs: WalletBalance) => {
           const leftPriority = getPriority(lhs.blockchain as Blockchain);
           const rightPriority = getPriority(rhs.blockchain as Blockchain);
           
           // Complete sort comparison with stable sorting
           if (leftPriority !== rightPriority) {
             return rightPriority - leftPriority; // Descending order
           }
           return lhs.currency.localeCompare(rhs.currency); // Stable secondary sort
         })
         .map((balance: WalletBalance): FormattedWalletBalance => ({
           ...balance,
           formatted: balance.amount.toFixed(2), // More precise formatting
           priority: getPriority(balance.blockchain as Blockchain),
         }));
     }, [balances, getPriority]);
   
     // Memoize row rendering to prevent unnecessary re-renders
     const rows = useMemo(() => {
       return processedBalances.map((balance: FormattedWalletBalance) => {
         const usdValue = prices[balance.currency] * balance.amount;
         return (
           <WalletRow 
             className={classes.row}
             key={`${balance.currency}-${balance.blockchain}`} // Stable, unique key
             amount={balance.amount}
             usdValue={usdValue}
             formattedAmount={balance.formatted}
           />
         );
       });
     }, [processedBalances, prices]);
   
     return (
       <div {...rest}>
         {children}
         {rows}
       </div>
     );
   };