// Preliminary Economics cause-and-effect chains
// Each chain is an ordered causal sequence a student must rebuild. Steps are
// stored in the CORRECT order and shuffled at run time.
// Fields: id, title, topic, sub, steps[] (ordered), why (one-line explanation)
const CHAINS = [

// ============ INTRODUCTION TO ECONOMICS · The economic problem & the PPF ============
{id:"ch-scarcity-choice", title:"Why scarcity forces choice", topic:"Introduction to Economics", sub:"The economic problem & the PPF",
 steps:["Wants are unlimited and recurrent","Resources available to satisfy them are limited","Not every want can be satisfied","A choice must be made between competing wants","The next best alternative is forgone","That forgone alternative is the opportunity cost"],
 why:"The economic problem runs from relative scarcity, through the need for choice, to opportunity cost."},

{id:"ch-capital-growth", title:"Choosing capital goods over consumer goods", topic:"Introduction to Economics", sub:"The economic problem & the PPF",
 steps:["An economy devotes more resources to capital goods","Fewer consumer goods are available today","The stock of capital in the economy grows","Labour becomes more productive","Productive capacity increases","The production possibility frontier shifts outward"],
 why:"Present sacrifice of consumption raises future capacity — the future implications of current choices."},

{id:"ch-ppf-inside", title:"From recession to the frontier", topic:"Introduction to Economics", sub:"The economic problem & the PPF",
 steps:["A downturn leaves resources unemployed","The economy produces at a point inside the PPF","Demand for goods and services recovers","Firms rehire idle labour and capital","Output rises with no new resources needed","The economy moves back onto the frontier"],
 why:"Points inside the PPF represent unemployed or underemployed resources, not a lack of capacity."},

{id:"ch-tech-ppf", title:"Technological improvement", topic:"Introduction to Economics", sub:"The economic problem & the PPF",
 steps:["A new technology is developed","The same inputs now produce more output","Productivity rises across the economy","Maximum attainable output increases","The PPF shifts outward","Previously unattainable combinations become attainable"],
 why:"Growth in productive capacity is shown by an outward shift, not a movement along the frontier."},

// ============ INTRODUCTION TO ECONOMICS · The operation of an economy ============
{id:"ch-cf-expansion", title:"An expansion in the circular flow", topic:"Introduction to Economics", sub:"The operation of an economy",
 steps:["Business investment spending rises","Injections now exceed leakages","Firms increase output to meet demand","Firms hire more labour and other resources","Household incomes rise","Consumption rises and the economy expands"],
 why:"When I + G + X exceeds S + T + M the circular flow expands and income, output and employment all rise."},

{id:"ch-cf-contraction", title:"A contraction in the circular flow", topic:"Introduction to Economics", sub:"The operation of an economy",
 steps:["Households become pessimistic about the future","The saving ratio rises and consumption falls","Leakages now exceed injections","Firms find stocks of unsold goods building up","Firms cut production and lay off workers","Household incomes fall and the economy contracts"],
 why:"When S + T + M exceeds I + G + X the flow of income shrinks — the classic contraction sequence."},

{id:"ch-cf-equilibrium", title:"Returning to equilibrium", topic:"Introduction to Economics", sub:"The operation of an economy",
 steps:["Leakages exceed injections and income falls","Falling income reduces saving and tax paid","Falling income reduces spending on imports","Total leakages shrink towards the level of injections","Leakages once again equal injections","The circular flow is back in equilibrium at a lower level of income"],
 why:"Equilibrium is restored by changes in income, which is why it can occur below full employment."},

{id:"ch-production-income", title:"From production to income", topic:"Introduction to Economics", sub:"The operation of an economy",
 steps:["Firms combine the four factors of production","Goods and services are produced","Firms pay rent, wages, interest and profit for those factors","Households receive income","Households spend that income on goods and services","Firms receive revenue and production continues"],
 why:"Production, distribution and exchange are linked in a continuous flow between households and firms."},

// ============ INTRODUCTION TO ECONOMICS · Economic systems & the business cycle ============
{id:"ch-price-signal", title:"How the price mechanism allocates resources", topic:"Introduction to Economics", sub:"Economic systems & the business cycle",
 steps:["Consumers increase their demand for a good","The price of that good rises","Producing it becomes more profitable","Firms shift resources into that industry","Output of the good increases","Resources have been reallocated without any central direction"],
 why:"Price acts as a signal and an incentive — the core of consumer sovereignty in a market economy."},

{id:"ch-boom", title:"The upswing to a boom", topic:"Introduction to Economics", sub:"Economic systems & the business cycle",
 steps:["Consumer and business confidence improves","Spending and investment increase","Firms expand output and hire more workers","Unemployment falls towards its minimum","Spare capacity in the economy is used up","Inflationary pressure builds at the peak of the cycle"],
 why:"The expansion phase ends in a boom, where demand outstrips capacity and prices accelerate."},

{id:"ch-recession", title:"The downswing into recession", topic:"Introduction to Economics", sub:"Economic systems & the business cycle",
 steps:["Confidence falls and spending is deferred","Firms experience falling sales","Production is cut back","Workers are made redundant","Household incomes and spending fall further","Real GDP contracts and unemployment rises"],
 why:"A downturn is self-reinforcing: falling income cuts spending, which cuts income again."},

{id:"ch-mixed-economy", title:"Why a pure market economy becomes a mixed economy", topic:"Introduction to Economics", sub:"Economic systems & the business cycle",
 steps:["Resources are allocated purely by the price mechanism","Public goods are not supplied because of the free rider problem","Externalities are ignored in private prices","Income is distributed only to owners of resources","Government intervenes to correct these failures","The economy becomes a mixed economy"],
 why:"Market failure is the standard justification for the government's role in the Australian economy."},

// ============ CONSUMERS AND BUSINESS · Consumers in the economy ============
{id:"ch-income-spending", title:"Rising income and household spending", topic:"Consumers and Business", sub:"Consumers in the economy",
 steps:["Household disposable income rises","Spending on necessities changes little","A larger share of extra income is available for luxuries","The average propensity to consume falls slightly","The average propensity to save rises","Total consumption still rises, but by less than income"],
 why:"As income rises, consumption rises absolutely but falls as a proportion of income."},

{id:"ch-advertising-sovereignty", title:"How advertising limits consumer sovereignty", topic:"Consumers and Business", sub:"Consumers in the economy",
 steps:["A firm launches a persuasive advertising campaign","Consumer tastes and preferences are shifted","Demand for the firm's product increases","Consumers buy what the firm wants them to buy","Production is directed by business rather than by consumers","Consumer sovereignty is weakened"],
 why:"Persuasive advertising, market power and imperfect information are the three standard limits to sovereignty."},

{id:"ch-confidence-saving", title:"Falling confidence and precautionary saving", topic:"Consumers and Business", sub:"Consumers in the economy",
 steps:["Households expect unemployment to rise","Consumers become less certain about future income","Precautionary saving increases","The household saving ratio rises","Spending on discretionary goods falls","Firms selling those goods experience weaker sales"],
 why:"Expectations are a key non-income determinant of the pattern of consumer spending and saving."},

{id:"ch-credit-dissaving", title:"Dissaving through credit", topic:"Consumers and Business", sub:"Consumers in the economy",
 steps:["A household's spending exceeds its current income","It draws on past savings or borrows","Consumption is brought forward from the future","Household debt rises","Future income must service that debt","Future consumption is reduced"],
 why:"Dissaving raises consumption now at the cost of consumption later — a future implication of choice."},

// ============ CONSUMERS AND BUSINESS · Business and production ============
{id:"ch-economies-scale", title:"Internal economies of scale", topic:"Consumers and Business", sub:"Business and production",
 steps:["A firm expands its scale of production","It buys inputs in larger quantities at lower unit prices","Fixed costs are spread over more units of output","Specialised machinery and management become viable","Average cost per unit falls","The firm gains a cost advantage over smaller rivals"],
 why:"Economies of scale are the reason average costs fall as output expands in the long run."},

{id:"ch-diseconomies", title:"Diseconomies of scale", topic:"Consumers and Business", sub:"Business and production",
 steps:["A firm continues to expand past its optimum size","Layers of management multiply","Communication and coordination become slower","Decision-making and accountability weaken","Average cost per unit begins to rise","The firm has moved into diseconomies of scale"],
 why:"Beyond the optimum size, managerial problems push long-run average costs back up."},

{id:"ch-technology-employment", title:"Technological change in the workplace", topic:"Consumers and Business", sub:"Business and production",
 steps:["A firm invests in new capital equipment","Capital is substituted for some labour tasks","Output per worker rises","Unit costs of production fall","Some workers are displaced while demand for skilled labour rises","Prices fall and the composition of employment changes"],
 why:"Technology raises productivity but changes both the level and the type of employment."},

{id:"ch-investment-growth", title:"Investment and economic growth", topic:"Consumers and Business", sub:"Business and production",
 steps:["Firms expect stronger future demand","Business investment spending increases","The economy's capital stock grows","Productive capacity and productivity rise","Output and incomes increase","Economic growth is sustained"],
 why:"Business is a source of economic growth because investment adds to both demand and capacity."},

{id:"ch-productivity-costs", title:"Productivity and unit costs", topic:"Consumers and Business", sub:"Business and production",
 steps:["Workers are trained and processes improved","Output per hour worked increases","The labour cost of each unit produced falls","The firm can lower prices or raise margins","The firm becomes more competitive","Sales and market share increase"],
 why:"Rising productivity is the only sustainable way to raise wages without raising unit costs."},

// ============ CONSUMERS AND BUSINESS · Firms' goals & the market environment ============
{id:"ch-profit-max", title:"Pursuing maximum profit", topic:"Consumers and Business", sub:"Firms' goals & the market environment",
 steps:["The firm identifies its total revenue at each output level","It identifies its total cost at each output level","It calculates the gap between revenue and cost","Output is set where that gap is greatest","Profit is maximised","Returns to owners and shareholders are maximised"],
 why:"Profit maximisation is the standard assumption about firm behaviour in the Preliminary course."},

{id:"ch-market-share", title:"Chasing market share instead of profit", topic:"Consumers and Business", sub:"Firms' goals & the market environment",
 steps:["A firm cuts price below the level that maximises profit","Sales volumes rise sharply","The firm's share of industry sales increases","Smaller competitors are squeezed out","The firm gains greater market power","Prices and profits can be raised later"],
 why:"Market share is a long-run goal that can conflict with short-run profit maximisation."},

{id:"ch-csr", title:"Ethical decision-making by a firm", topic:"Consumers and Business", sub:"Firms' goals & the market environment",
 steps:["A firm adopts higher environmental and labour standards","Short-run production costs rise","Consumers respond to the firm's ethical reputation","Brand loyalty and demand strengthen","The firm can charge a price premium","Long-run profitability is protected"],
 why:"Ethical decision-making affects costs, prices, employment and the firm's competitive position."},

{id:"ch-globalisation-firm", title:"Globalisation and the Australian firm", topic:"Consumers and Business", sub:"Firms' goals & the market environment",
 steps:["Trade barriers are reduced","Cheaper imported substitutes enter the Australian market","Domestic firms lose sales at existing prices","Firms must cut costs or differentiate their product","Inefficient producers exit the industry","Surviving firms become more efficient and export-oriented"],
 why:"Exposure to global competition forces structural change on domestic industry."},

// ============ MARKETS · Demand, supply & market equilibrium ============
{id:"ch-demand-shift", title:"A rise in income shifts demand", topic:"Markets", sub:"Demand, supply & market equilibrium",
 steps:["Household incomes rise","Consumers can afford more of a normal good at every price","The demand curve shifts to the right","At the old price there is now a shortage","Price is bid up towards a new equilibrium","Both equilibrium price and quantity increase"],
 why:"A non-price factor shifts the curve; price then changes to clear the market."},

{id:"ch-supply-shift", title:"A rise in input costs shifts supply", topic:"Markets", sub:"Demand, supply & market equilibrium",
 steps:["The cost of a key factor of production rises","Producing each unit is now less profitable","The supply curve shifts to the left","At the old price there is now a shortage","Price rises to a new equilibrium","Equilibrium price is higher and quantity is lower"],
 why:"Supply-side shocks raise price and cut quantity — the opposite of a demand-driven price rise."},

{id:"ch-substitute", title:"A price rise in a substitute good", topic:"Markets", sub:"Demand, supply & market equilibrium",
 steps:["The price of a substitute good rises","Consumers compare relative prices","Some consumers switch away from the substitute","Demand for this good increases at every price","The demand curve shifts to the right","Equilibrium price and quantity both rise"],
 why:"Substitutes are linked through demand: a price change in one shifts the demand curve for the other."},

{id:"ch-shortage-clearing", title:"How a shortage clears itself", topic:"Markets", sub:"Demand, supply & market equilibrium",
 steps:["Price is set below the equilibrium level","Quantity demanded exceeds quantity supplied","A shortage of the good develops","Competing buyers bid the price up","Quantity demanded contracts and quantity supplied expands","The market returns to equilibrium"],
 why:"Disequilibrium is temporary in a free market: price adjusts until the market clears."},

{id:"ch-price-ceiling", title:"Imposing a price ceiling", topic:"Markets", sub:"Demand, supply & market equilibrium",
 steps:["Government sets a maximum price below equilibrium","Quantity demanded rises and quantity supplied falls","A persistent shortage develops","Price is not permitted to ration the good","Queues, waiting lists or black markets emerge","Resources are allocated less efficiently"],
 why:"A binding price ceiling protects buyers on price but creates a shortage that must be rationed some other way."},

{id:"ch-price-floor", title:"Imposing a price floor", topic:"Markets", sub:"Demand, supply & market equilibrium",
 steps:["Government sets a minimum price above equilibrium","Quantity supplied rises and quantity demanded falls","A persistent surplus develops","The surplus cannot be sold at the legal price","Government or producers must store or dispose of it","Resources are drawn into an over-supplied industry"],
 why:"A binding price floor supports sellers' incomes but creates unsold surplus output."},

// ============ MARKETS · Price elasticity of demand & supply ============
{id:"ch-inelastic-revenue", title:"Raising the price of an inelastic good", topic:"Markets", sub:"Price elasticity of demand & supply",
 steps:["A good has few close substitutes","Consumers cannot easily switch away from it","Demand for the good is price inelastic","The seller raises the price","Quantity demanded falls by proportionally less","Total revenue rises"],
 why:"Where demand is inelastic, the percentage fall in quantity is smaller than the percentage rise in price."},

{id:"ch-elastic-revenue", title:"Raising the price of an elastic good", topic:"Markets", sub:"Price elasticity of demand & supply",
 steps:["A good has many close substitutes","The seller raises the price","Consumers switch readily to alternatives","Quantity demanded falls by proportionally more than price rose","Demand is shown to be price elastic","Total revenue falls"],
 why:"The total outlay method: revenue moves in the opposite direction to price when demand is elastic."},

{id:"ch-tax-incidence", title:"Who really pays an indirect tax", topic:"Markets", sub:"Price elasticity of demand & supply",
 steps:["Government places an excise tax on a good","The supply curve shifts to the left by the amount of the tax","Demand for the good is highly inelastic","Consumers keep buying almost the same quantity","Producers pass most of the tax on in the price","The incidence of the tax falls mainly on consumers"],
 why:"The more inelastic demand is relative to supply, the more of the tax burden falls on the buyer."},

{id:"ch-time-elasticity", title:"Why elasticity rises over time", topic:"Markets", sub:"Price elasticity of demand & supply",
 steps:["The price of a good rises sharply","In the short run consumers have no alternative","Demand is initially inelastic","Over time substitutes are developed and habits change","Consumers switch away from the good","Demand becomes more elastic in the long run"],
 why:"Time is one of the four determinants of price elasticity of demand."},

{id:"ch-supply-elasticity", title:"Spare capacity and supply elasticity", topic:"Markets", sub:"Price elasticity of demand & supply",
 steps:["An industry is operating well below full capacity","The market price of its product rises","Firms can bring idle plant back into use quickly","Output expands rapidly with little extra cost","Quantity supplied rises proportionally more than price","Supply is shown to be price elastic"],
 why:"Excess capacity, storability and time are the main determinants of price elasticity of supply."},

// ============ MARKETS · Competition & market efficiency ============
{id:"ch-competition-price", title:"New entrants increase competition", topic:"Markets", sub:"Competition & market efficiency",
 steps:["An industry is earning above-normal profits","New firms are attracted into the industry","Market supply increases","Market price falls","Above-normal profits are competed away","Consumers gain lower prices and greater choice"],
 why:"Free entry is what drives price towards cost in a competitive market."},

{id:"ch-monopoly-power", title:"How a monopoly restricts output", topic:"Markets", sub:"Competition & market efficiency",
 steps:["High barriers to entry prevent new firms entering","A single firm supplies the whole market","The firm faces the entire market demand curve","It restricts output below the competitive level","Price is raised above the competitive level","Consumer welfare falls and resources are misallocated"],
 why:"Market power allows a firm to be a price maker rather than a price taker."},

{id:"ch-differentiation", title:"Product differentiation in monopolistic competition", topic:"Markets", sub:"Competition & market efficiency",
 steps:["Many firms sell a similar product","One firm differentiates its product through branding and quality","Consumers perceive it as distinct from its rivals","The firm's demand becomes less price elastic","The firm gains limited power to set its own price","It can raise price without losing all its customers"],
 why:"Differentiation is how firms in monopolistic competition escape being pure price takers."},

{id:"ch-collusion", title:"Collusion in an oligopoly", topic:"Markets", sub:"Competition & market efficiency",
 steps:["A few large firms dominate the industry","Each firm's pricing affects the others directly","The firms secretly agree to fix prices","Output is restricted below the competitive level","Prices and industry profits rise","The ACCC prosecutes the firms under competition law"],
 why:"Interdependence makes collusion tempting in oligopoly, which is why it is prohibited."},

// ============ LABOUR MARKETS · Demand & supply of labour ============
{id:"ch-derived-demand", title:"Why demand for labour is derived", topic:"Labour Markets", sub:"Demand & supply of labour",
 steps:["Consumer demand for a firm's product increases","The firm expands its output","More labour is needed to produce that output","The firm's demand for labour increases","Demand for labour across the industry rises","The wage rate and level of employment both rise"],
 why:"Labour is not wanted for its own sake — demand for it is derived from demand for what it produces."},

{id:"ch-productivity-wage", title:"Productivity and the wage rate", topic:"Labour Markets", sub:"Demand & supply of labour",
 steps:["Workers receive additional training","The marginal productivity of labour rises","Each worker adds more to the firm's revenue","The firm is willing to employ more workers at each wage","The demand curve for labour shifts right","Wages and employment both increase"],
 why:"Demand for labour reflects its marginal productivity, so training raises both wages and jobs."},

{id:"ch-participation", title:"A rise in the participation rate", topic:"Labour Markets", sub:"Demand & supply of labour",
 steps:["Job opportunities improve as the economy grows","Discouraged workers resume looking for work","The labour force participation rate rises","The size of the labour force increases","The measured unemployment rate can rise in the short term","Employment continues to grow as the expansion continues"],
 why:"The participation rate explains why unemployment can rise even while jobs are being created."},

{id:"ch-immigration-labour", title:"Skilled migration and the labour market", topic:"Labour Markets", sub:"Demand & supply of labour",
 steps:["Australia increases its skilled migration intake","The supply of skilled labour increases","The supply curve for that occupation shifts right","Upward pressure on wages in the occupation eases","Skill shortages are reduced","Firms can expand output without bidding up wages"],
 why:"Migration is a key influence on the supply side of the Australian labour market."},

// ============ LABOUR MARKETS · Wage determination & institutions ============
{id:"ch-enterprise-bargain", title:"Enterprise bargaining and productivity", topic:"Labour Markets", sub:"Wage determination & institutions",
 steps:["Employees and employer negotiate at the workplace level","Work practices are changed to lift output per worker","Productivity in the enterprise rises","A wage increase is funded by that productivity gain","Unit labour costs remain steady","The wage rise is non-inflationary"],
 why:"Productivity-linked bargaining allows real wages to rise without adding to cost pressures."},

{id:"ch-minimum-wage", title:"Raising the national minimum wage", topic:"Labour Markets", sub:"Wage determination & institutions",
 steps:["The Fair Work Commission raises the national minimum wage","The wage floor is set above the market clearing wage","The quantity of low-skilled labour supplied increases","The quantity demanded by employers decreases","A surplus of low-skilled labour develops","Living standards rise for those employed but unemployment risk increases for others"],
 why:"A minimum wage is a price floor in the labour market: it improves equity but can cost jobs."},

{id:"ch-union-power", title:"Union bargaining power", topic:"Labour Markets", sub:"Wage determination & institutions",
 steps:["Workers join together in a trade union","The union bargains collectively on their behalf","The threat of industrial action strengthens their position","The employer agrees to higher wages and better conditions","Labour costs for the firm rise","The firm seeks productivity gains or reduces hiring"],
 why:"Collective bargaining shifts the balance of market power between employees and employers."},

{id:"ch-real-wage", title:"When inflation outpaces wages", topic:"Labour Markets", sub:"Wage determination & institutions",
 steps:["Nominal wages rise by two per cent","Consumer prices rise by four per cent","The purchasing power of each dollar earned falls","Real wages fall by around two per cent","Households can buy fewer goods and services","Living standards decline despite a pay rise"],
 why:"Only real wage growth — nominal growth minus inflation — raises material living standards."},

// ============ LABOUR MARKETS · Differences in income from work ============
{id:"ch-human-capital", title:"Education and the wage differential", topic:"Labour Markets", sub:"Differences in income from work",
 steps:["An occupation requires lengthy education and training","Few workers are willing or able to meet that requirement","The supply of labour to the occupation is restricted","Employers compete for a small pool of qualified workers","The wage rate for the occupation is bid up","A wage differential opens between skilled and unskilled work"],
 why:"Restricted supply, not effort alone, explains most persistent occupational wage differentials."},

{id:"ch-gender-gap", title:"How the gender pay gap arises", topic:"Labour Markets", sub:"Differences in income from work",
 steps:["Women are concentrated in lower-paid industries and occupations","Career interruptions occur for caring responsibilities","Fewer years of continuous experience are accumulated","Progression into senior, higher-paid roles is slower","Average female earnings fall behind average male earnings","A persistent gender pay gap results"],
 why:"Occupational segregation and interrupted careers are the main structural causes of the gap."},

{id:"ch-casualisation", title:"The effect of casualisation", topic:"Labour Markets", sub:"Differences in income from work",
 steps:["Firms seek greater flexibility in staffing levels","A larger share of jobs is offered on a casual basis","Workers receive a loading but no paid leave","Hours and earnings become less predictable","Access to credit and long-term planning is harder","Income insecurity and inequality increase"],
 why:"Casualisation raises hourly pay but reduces non-wage outcomes and income security."},

// ============ LABOUR MARKETS · Trends, equity & quality of life ============
{id:"ch-unemployment-costs", title:"The costs of unemployment", topic:"Labour Markets", sub:"Labour market trends, equity & quality of life",
 steps:["A downturn causes workers to lose their jobs","The economy produces below its capacity and output is lost","Income tax revenue falls while welfare spending rises","The government's budget position deteriorates","Unemployed workers lose skills the longer they are out of work","Long-term unemployment and inequality increase"],
 why:"Unemployment imposes both economic costs (lost output and revenue) and social costs."},

{id:"ch-structural-change", title:"Structural change in the workforce", topic:"Labour Markets", sub:"Labour market trends, equity & quality of life",
 steps:["Technology and global competition change the pattern of production","Employment in manufacturing declines","Demand grows in services such as health and education","Displaced workers lack the skills the new jobs require","Structural unemployment rises in the short term","Retraining eventually allows workers to move into growing industries"],
 why:"Structural unemployment arises from a mismatch of skills and location, not a shortage of demand."},

{id:"ch-work-quality", title:"Work and quality of life", topic:"Labour Markets", sub:"Labour market trends, equity & quality of life",
 steps:["An individual gains secure, well-paid employment","Household income and consumption rise","Access to housing, health care and education improves","Financial stress and social exclusion are reduced","Self-esteem and community participation improve","Both material and non-material living standards rise"],
 why:"Employment affects quality of life through income and through non-material benefits."},

// ============ FINANCIAL MARKETS · Role & types of financial markets ============
{id:"ch-intermediation", title:"How financial intermediation works", topic:"Financial Markets", sub:"Role & types of financial markets",
 steps:["Households save part of their income","Those savings are deposited with financial institutions","Institutions pool small, short-term deposits","The pooled funds are lent as larger, longer-term loans","Businesses use the funds for investment","Productive capacity and economic growth increase"],
 why:"Intermediaries transform the size, term and risk of funds between savers and borrowers."},

{id:"ch-primary-secondary", title:"From a float to the secondary market", topic:"Financial Markets", sub:"Role & types of financial markets",
 steps:["A company decides to raise new equity capital","Shares are issued to investors on the primary market","The company receives the funds and invests them","Investors later wish to sell their holdings","The shares are traded on the secondary market","No new funds are raised but investors gain liquidity"],
 why:"Only the primary market raises new funds; the secondary market provides the liquidity that makes it possible."},

{id:"ch-share-price", title:"Why share prices rise", topic:"Financial Markets", sub:"Role & types of financial markets",
 steps:["A company reports stronger than expected profits","Investors revise up their expectations of future dividends","Demand for the company's shares increases","Buyers bid the share price higher","Existing shareholders make a capital gain","The company's market capitalisation rises"],
 why:"Share prices reflect expectations of future earnings, not just current results."},

// ============ FINANCIAL MARKETS · Borrowers, lenders, shares & regulation ============
{id:"ch-risk-premium", title:"Risk and the interest rate charged", topic:"Financial Markets", sub:"Borrowers, lenders, shares & regulation",
 steps:["A borrower has an uncertain income and little security","The lender assesses a higher probability of default","A risk premium is added to the base lending rate","The borrower faces a higher interest rate","Repayments consume more of the borrower's income","The borrower must reduce the size of the loan sought"],
 why:"The degree of risk is one of the main factors determining the interest rate an individual borrower pays."},

{id:"ch-demand-funds", title:"Rising demand for funds", topic:"Financial Markets", sub:"Borrowers, lenders, shares & regulation",
 steps:["Business confidence about future sales improves","Firms plan additional investment projects","The demand for loanable funds increases","At the existing interest rate there is excess demand","Interest rates are bid upwards","Only the most profitable projects proceed"],
 why:"The interest rate rations funds between competing borrowers in the loanable funds market."},

{id:"ch-prudential", title:"Why prudential regulation matters", topic:"Financial Markets", sub:"Borrowers, lenders, shares & regulation",
 steps:["Banks lend far more than they hold in liquid reserves","Depositors rely on being able to withdraw on demand","APRA imposes capital and liquidity requirements","Institutions must hold a buffer against losses","The risk of an institution failing is reduced","Confidence in the financial system is maintained"],
 why:"Prudential supervision protects depositors and, through them, the stability of the whole system."},

// ============ FINANCIAL MARKETS · Interest rates & the Reserve Bank ============
{id:"ch-rba-tighten", title:"The RBA raises the cash rate", topic:"Financial Markets", sub:"Interest rates & the Reserve Bank",
 steps:["The RBA sells government securities in the money market","The supply of exchange settlement funds falls","Banks compete for scarcer overnight funds","The cash rate rises to the new target","Banks pass the increase on to lending rates","Borrowing and consumer spending slow"],
 why:"Domestic market operations change the supply of settlement funds, which moves the cash rate."},

{id:"ch-rba-loosen", title:"The RBA cuts the cash rate", topic:"Financial Markets", sub:"Interest rates & the Reserve Bank",
 steps:["The RBA buys government securities in the money market","The supply of exchange settlement funds rises","The cash rate falls to the new lower target","Banks reduce their lending rates","Borrowing becomes cheaper for households and firms","Consumption, investment and economic growth increase"],
 why:"Expansionary monetary policy works by lowering the cost and raising the availability of credit."},

{id:"ch-rate-housing", title:"Interest rates and the housing market", topic:"Financial Markets", sub:"Interest rates & the Reserve Bank",
 steps:["The cash rate is reduced","Variable mortgage rates fall","The monthly repayment on a given loan falls","Households can service a larger mortgage","Demand for housing increases","House prices rise and construction activity picks up"],
 why:"Housing is one of the most interest-sensitive parts of the Australian economy."},

{id:"ch-inflation-expect", title:"Inflation expectations and interest rates", topic:"Financial Markets", sub:"Interest rates & the Reserve Bank",
 steps:["Consumers and firms expect higher inflation ahead","Lenders realise repayments will be worth less in real terms","Lenders demand a higher nominal interest rate","Nominal interest rates in the market rise","The real interest rate is restored","Borrowing costs rise for households and business"],
 why:"Expected inflation is built into nominal rates so that lenders protect their real return."},

// ============ GOVERNMENT AND THE ECONOMY · Role of government & market failure ============
{id:"ch-neg-externality", title:"A negative externality in production", topic:"Government and the Economy", sub:"Role of government & market failure",
 steps:["A factory discharges pollution into a river","The cost of that pollution falls on the wider community","The firm's private cost is less than the true social cost","Price does not reflect the full cost of production","The good is over-produced and over-consumed","Resources are misallocated and market failure occurs"],
 why:"Externalities cause market failure because private prices omit third-party costs."},

{id:"ch-pos-externality", title:"A positive externality in consumption", topic:"Government and the Economy", sub:"Role of government & market failure",
 steps:["An individual is vaccinated against a contagious disease","The individual gains a private benefit","Others in the community are less likely to be infected","Social benefit exceeds private benefit","Individuals under-consume the good at the market price","Government subsidises or provides it to lift consumption"],
 why:"Merit goods generate spillover benefits, so the market under-produces them."},

{id:"ch-monopoly-failure", title:"Abuse of monopoly power", topic:"Government and the Economy", sub:"Role of government & market failure",
 steps:["One firm gains control of an essential industry","Barriers prevent rivals from entering","The firm restricts output and raises price","Consumers have no alternative supplier","Resources are allocated inefficiently","Government regulates the firm or promotes competition"],
 why:"Concentrated market power is a form of market failure that justifies competition policy."},

{id:"ch-inequality-failure", title:"Why the market leaves some behind", topic:"Government and the Economy", sub:"Role of government & market failure",
 steps:["The market distributes income according to ownership of resources","People with few resources and low skills earn little","Some households cannot afford basic goods and services","Relative poverty and disadvantage emerge","The market has no mechanism to correct this","Government redistributes income through tax and transfers"],
 why:"An inequitable distribution of income is a market failure on equity rather than efficiency grounds."},

// ============ GOVERNMENT AND THE ECONOMY · Public goods & government intervention ============
{id:"ch-public-good", title:"Why the market will not supply a public good", topic:"Government and the Economy", sub:"Public goods & government intervention",
 steps:["A good is non-excludable and non-rival in consumption","No one can be prevented from using it once provided","Consumers have an incentive to free ride","Private firms cannot charge a price and cover their costs","No private firm is willing to supply the good","Government provides it and funds it from taxation"],
 why:"Non-excludability creates the free rider problem, which is why public goods must be publicly funded."},

{id:"ch-subsidy", title:"Subsidising a merit good", topic:"Government and the Economy", sub:"Public goods & government intervention",
 steps:["Government identifies under-consumption of a merit good","A subsidy is paid to producers of the good","The supply curve shifts to the right","The price paid by consumers falls","Quantity consumed increases","Consumption moves closer to the socially optimal level"],
 why:"A subsidy internalises the positive externality by lowering the price consumers face."},

{id:"ch-pollution-tax", title:"Taxing a polluting industry", topic:"Government and the Economy", sub:"Public goods & government intervention",
 steps:["Government levies a tax equal to the external cost of pollution","The firm's private costs now include the social cost","The supply curve shifts to the left","The market price rises and quantity falls","Production moves towards the socially optimal level","The externality has been internalised"],
 why:"Corrective taxation makes the polluter pay, restoring allocative efficiency."},

{id:"ch-privatisation", title:"Privatising a government business enterprise", topic:"Government and the Economy", sub:"Public goods & government intervention",
 steps:["Government sells a public trading enterprise to private owners","The enterprise faces commercial profit incentives","Management cuts costs and improves productivity","Government receives sale proceeds and stops funding losses","Prices may rise where the firm retains market power","Regulation is needed to protect consumers"],
 why:"Privatisation typically raises efficiency but can require ongoing regulation of a private monopoly."},

// ============ GOVERNMENT AND THE ECONOMY · Taxation, the budget & redistribution ============
{id:"ch-progressive-tax", title:"How a progressive tax reduces inequality", topic:"Government and the Economy", sub:"Taxation, the budget & redistribution",
 steps:["Higher income earners face higher marginal tax rates","A larger proportion of high incomes is collected in tax","Revenue is redistributed as transfer payments and services","Lower income households receive more than they pay","The gap between highest and lowest disposable incomes narrows","The Lorenz curve moves closer to the line of equality"],
 why:"Progressive taxation combined with targeted transfers is the main redistribution mechanism."},

{id:"ch-regressive-gst", title:"Why the GST is regressive", topic:"Government and the Economy", sub:"Taxation, the budget & redistribution",
 steps:["The GST is levied at a flat rate on most goods and services","Lower income households spend most of their income","Higher income households save a larger share of income","The tax paid is a larger proportion of a low income","The tax burden falls more heavily on low income earners","The tax is regressive in its effect"],
 why:"A flat-rate indirect tax is regressive because propensity to consume falls as income rises."},

{id:"ch-deficit-stimulus", title:"A budget deficit as a stabiliser", topic:"Government and the Economy", sub:"Taxation, the budget & redistribution",
 steps:["The economy enters a downturn","Tax revenue falls automatically as incomes fall","Welfare spending rises automatically as unemployment rises","The budget moves into deficit","Injections into the circular flow exceed leakages","Aggregate demand is supported and the downturn is cushioned"],
 why:"Automatic stabilisers work through the budget balance without any change in policy settings."},

{id:"ch-surplus-contraction", title:"A budget surplus withdraws demand", topic:"Government and the Economy", sub:"Taxation, the budget & redistribution",
 steps:["Government revenue exceeds government expenditure","Taxation leakages exceed government spending injections","Aggregate demand in the economy is reduced","Inflationary pressure eases","Government debt is repaid","Fiscal capacity is rebuilt for the next downturn"],
 why:"A surplus is contractionary in effect, dampening demand and building fiscal room."},

{id:"ch-transfer-payments", title:"Transfer payments and living standards", topic:"Government and the Economy", sub:"Taxation, the budget & redistribution",
 steps:["A household loses its main source of income","It becomes eligible for income support payments","Disposable income is partly restored","Basic consumption can be maintained","The household avoids falling into poverty","Inequality in the distribution of disposable income is reduced"],
 why:"Transfers convert a highly unequal market income distribution into a more equal final distribution."},
];
