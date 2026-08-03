// ====================================================================
// Preliminary Economics — syllabus "students learn about" content
// Dot points from the NESA Economics Stage 6 Syllabus (2009), section 9:
// Preliminary course (Topics 1 to 6). Used by the Syllabus Drills.
//
//   t = the dot point, as close to NESA wording as readability allows
//   k = key terms inside t that can be blanked out for the cloze game
//       (each MUST appear verbatim, same case, inside t)
//   x = true  -> never used as a "guess the sub-area" prompt or as a
//                decoy, because the wording is generic or duplicated
//                across sub-areas
//
// Mapping note: the syllabus's own headings are folded into the 19
// sub-areas this quiz uses everywhere else (see SYLLABUS in syllabus.js).
// ====================================================================
"use strict";

const SYL_CONTENT = {
  "Introduction to Economics": {
    "The economic problem & the PPF": [
      {t:"The economic problem — wants, resources and scarcity", k:["wants, resources and scarcity"]},
      {t:"The need for choice by individuals and society", k:["choice"]},
      {t:"Opportunity cost and its application", k:["Opportunity cost"]},
      {t:"Opportunity cost and its application through production possibility frontiers", k:["production possibility frontiers"]},
      {t:"Future implications of current choices by individuals, businesses and governments", k:["Future implications"]},
      {t:"Economic factors underlying decision-making by individuals, business and governments", k:["Economic factors"]},
      {t:"The nature of wants — unlimited, recurrent, complementary and competing", k:["unlimited, recurrent, complementary and competing"]},
      {t:"Scarcity of resources relative to unlimited wants", k:["Scarcity"], x:true}
    ],
    "The operation of an economy": [
      {t:"Production of goods and services from resources — natural, labour, capital and entrepreneurial", k:["natural, labour, capital and entrepreneurial"]},
      {t:"Distribution and exchange of goods and services", k:["Distribution and exchange"]},
      {t:"Provision of income through returns to the factors of production", k:["Provision of income"]},
      {t:"Provision of employment and quality of life", k:["employment and quality of life"]},
      {t:"The circular flow of income — individuals, businesses, financial institutions, governments and international trade and financial flows", k:["circular flow of income"]},
      {t:"Leakages and injections in the circular flow of income", k:["Leakages and injections"]},
      {t:"Equilibrium in the circular flow of income", k:["Equilibrium"]},
      {t:"Expansion and contraction of the level of economic activity", k:["Expansion and contraction"]}
    ],
    "Economic systems & the business cycle": [
      {t:"Market, centrally planned and mixed economies", k:["Market, centrally planned and mixed economies"]},
      {t:"The price mechanism and its role in allocating resources", k:["price mechanism"]},
      {t:"Product markets and factor markets", k:["Product markets and factor markets"]},
      {t:"Consumer sovereignty in a market economy", k:["Consumer sovereignty"]},
      {t:"Australia as a mixed economy — government intervention and resource allocation", k:["mixed economy"]},
      {t:"The business cycle and its phases", k:["business cycle"]},
      {t:"The adverse effects of booms and recessions", k:["booms and recessions"]},
      {t:"Similarities and differences between the Australian economy and an economy in Asia — economic growth and quality of life", k:["economic growth and quality of life"]},
      {t:"Comparison with an Asian economy — employment and unemployment", k:["employment and unemployment"]},
      {t:"Comparison with an Asian economy — the distribution of income", k:["distribution of income"]},
      {t:"Comparison with an Asian economy — environmental sustainability", k:["environmental sustainability"]},
      {t:"Comparison with an Asian economy — the role of government in health, education and social welfare", k:["health, education and social welfare"]}
    ]
  },

  "Consumers and Business": {
    "Consumers in the economy": [
      {t:"The role of consumers in the economy", k:["role of consumers"]},
      {t:"Consumer sovereignty and the direction of production", k:["Consumer sovereignty"], x:true},
      {t:"Limits to consumer sovereignty — persuasive advertising, marketing and market power", k:["persuasive advertising"]},
      {t:"Limits to consumer sovereignty — imperfect information", k:["imperfect information"]},
      {t:"Patterns of consumer spending and saving", k:["spending and saving"]},
      {t:"Variations in spending and saving with the level of income and age", k:["income and age"]},
      {t:"Dissaving and the use of credit by consumers", k:["Dissaving"]},
      {t:"Factors influencing individual consumer choice — income and price", k:["income and price"]},
      {t:"Factors influencing individual consumer choice — prices of substitutes and complements", k:["substitutes and complements"]},
      {t:"Factors influencing individual consumer choice — consumer expectations, tastes and preferences", k:["tastes and preferences"]},
      {t:"Sources of income — wages, rent, interest and profit", k:["wages, rent, interest and profit"]},
      {t:"Social welfare payments as a source of household income", k:["Social welfare payments"]},
      {t:"The relative significance of the sources of income in Australia", k:["relative significance"]}
    ],
    "Business and production": [
      {t:"The definition of a firm and an industry", k:["firm and an industry"]},
      {t:"A firm's production decisions — what and how much to produce", k:["production decisions"]},
      {t:"Business as a source of economic growth", k:["source of economic growth"]},
      {t:"Efficiency and the production process", k:["Efficiency"]},
      {t:"Productivity and its measurement", k:["Productivity"]},
      {t:"Internal economies of scale", k:["Internal economies of scale"]},
      {t:"External economies of scale", k:["External economies of scale"]},
      {t:"Diseconomies of scale", k:["Diseconomies of scale"]},
      {t:"Fixed costs, variable costs and total cost in the short run", k:["Fixed costs, variable costs"]},
      {t:"The impact of investment on production methods, prices, employment and output", k:["investment"]},
      {t:"The impact of technological change on production", k:["technological change"]},
      {t:"The impact of ethical decision-making on business operations", k:["ethical decision-making"]}
    ],
    "Firms' goals & the market environment": [
      {t:"The goals of the firm — maximising profits", k:["maximising profits"]},
      {t:"The goals of the firm — meeting shareholder expectations", k:["shareholder expectations"]},
      {t:"The goals of the firm — increasing market share", k:["market share"]},
      {t:"The goals of the firm — satisficing behaviour", k:["satisficing"]},
      {t:"The effect of business decisions on profits and prices", k:["profits and prices"]},
      {t:"The effect of business decisions on the level and type of employment", k:["level and type of employment"]},
      {t:"The effect of business decisions on the range of products available", k:["range of products"]},
      {t:"The effect of business decisions on globalisation", k:["globalisation"]},
      {t:"The effect of business decisions on environmental sustainability", k:["environmental sustainability"], x:true},
      {t:"Investigating the factors leading to change in a particular industry", k:["change in a particular industry"]},
      {t:"The relationship between consumers and business in the economy", k:["consumers and business"]}
    ]
  },

  "Markets": {
    "Demand, supply & market equilibrium": [
      {t:"The law of demand", k:["law of demand"]},
      {t:"Individual and market demand schedules and curves", k:["Individual and market demand"]},
      {t:"Factors affecting market demand — price of the good", k:["price of the good"]},
      {t:"Factors affecting market demand — the level and distribution of income", k:["level and distribution of income"]},
      {t:"Factors affecting market demand — the size and composition of the population", k:["size and composition of the population"]},
      {t:"Factors affecting market demand — tastes and preferences", k:["tastes and preferences"], x:true},
      {t:"Factors affecting market demand — prices of substitutes and complements", k:["substitutes and complements"], x:true},
      {t:"Factors affecting market demand — expected future prices", k:["expected future prices"]},
      {t:"Movements along and shifts of the demand curve", k:["Movements along and shifts"]},
      {t:"The law of supply", k:["law of supply"]},
      {t:"Individual and market supply schedules and curves", k:["Individual and market supply"]},
      {t:"Factors affecting market supply — the cost of factors of production", k:["cost of factors of production"]},
      {t:"Factors affecting market supply — the number of suppliers in the market", k:["number of suppliers"]},
      {t:"Factors affecting market supply — changes in technology", k:["changes in technology"]},
      {t:"Movements along and shifts of the supply curve", k:["shifts of the supply curve"]},
      {t:"Market equilibrium — establishing equilibrium using demand and supply diagrams", k:["Market equilibrium"]},
      {t:"The effects of changes in supply and demand on equilibrium price and quantity", k:["equilibrium price and quantity"]},
      {t:"The role of the market in solving the economic problem", k:["solving the economic problem"]},
      {t:"Relative prices and opportunity cost in a market", k:["Relative prices"]}
    ],
    "Price elasticity of demand & supply": [
      {t:"The significance of price elasticity of demand for market research and pricing", k:["price elasticity of demand"]},
      {t:"Elastic, inelastic and unit elastic demand", k:["Elastic, inelastic and unit elastic"]},
      {t:"Calculation of price elasticity of demand using the total outlay method", k:["total outlay method"]},
      {t:"Factors affecting elasticity of demand — availability of substitutes", k:["availability of substitutes"]},
      {t:"Factors affecting elasticity of demand — necessities and luxuries", k:["necessities and luxuries"]},
      {t:"Factors affecting elasticity of demand — the proportion of income spent on the good", k:["proportion of income"]},
      {t:"Factors affecting elasticity of demand — the length of time since a price change", k:["length of time"]},
      {t:"Elastic and inelastic supply", k:["Elastic and inelastic supply"]},
      {t:"Factors affecting elasticity of supply — the time period of production", k:["time period of production"]},
      {t:"Factors affecting elasticity of supply — the ability to hold and store stock", k:["hold and store stock"]},
      {t:"Factors affecting elasticity of supply — excess capacity in the industry", k:["excess capacity"]}
    ],
    "Competition & market efficiency": [
      {t:"Market structures — pure competition", k:["pure competition"]},
      {t:"Market structures — monopolistic competition", k:["monopolistic competition"]},
      {t:"Market structures — oligopoly", k:["oligopoly"]},
      {t:"Market structures — monopoly", k:["monopoly"]},
      {t:"The effect of competition on price and output", k:["competition on price and output"]},
      {t:"The effect of market power on price and output", k:["market power"]},
      {t:"Product differentiation and barriers to entry", k:["barriers to entry"]},
      {t:"Market failure — public goods", k:["public goods"]},
      {t:"Market failure — merit goods", k:["merit goods"]},
      {t:"Market failure — externalities", k:["externalities"]},
      {t:"Government intervention in markets — ceiling prices", k:["ceiling prices"]},
      {t:"Government intervention in markets — floor prices", k:["floor prices"]},
      {t:"Government intervention in markets — taxes, subsidies and regulation", k:["taxes, subsidies and regulation"]}
    ]
  },

  "Labour Markets": {
    "Demand & supply of labour": [
      {t:"The demand for labour as a derived demand", k:["derived demand"]},
      {t:"The demand for labour by firms — the output of the firm", k:["output of the firm"]},
      {t:"The demand for labour by firms — the productivity of labour", k:["productivity of labour"]},
      {t:"The demand for labour by firms — the cost of other inputs", k:["cost of other inputs"]},
      {t:"The supply of labour — pay levels and working conditions", k:["pay levels and working conditions"]},
      {t:"The supply of labour — education, skills and experience required", k:["education, skills and experience"]},
      {t:"The supply of labour — mobility of the labour force", k:["mobility"]},
      {t:"The supply of labour — the labour force participation rate", k:["participation rate"]},
      {t:"The Australian workforce — employed and unemployed", k:["employed and unemployed"]},
      {t:"General characteristics of the Australian workforce", k:["Australian workforce"]},
      {t:"The interaction of demand and supply in setting the wage rate and the level of employment", k:["wage rate"]},
      {t:"Comparing and contrasting the labour market with product markets", k:["product markets"]}
    ],
    "Wage determination & institutions": [
      {t:"Labour market institutions — trade unions", k:["trade unions"]},
      {t:"Labour market institutions — employer associations", k:["employer associations"]},
      {t:"Labour market institutions — the role of government", k:["role of government"], x:true},
      {t:"The current industrial relations framework in Australia", k:["industrial relations framework"]},
      {t:"Awards and the safety net of minimum wages and conditions", k:["Awards"]},
      {t:"Enterprise agreements and workplace bargaining", k:["Enterprise agreements"]},
      {t:"Individual contracts of employment", k:["Individual contracts"]},
      {t:"The national minimum wage and its determination", k:["national minimum wage"]},
      {t:"Industrial disputes and their resolution", k:["Industrial disputes"]},
      {t:"The role of the Fair Work Commission", k:["Fair Work Commission"]},
      {t:"Productivity and its relationship with wage outcomes", k:["Productivity"], x:true}
    ],
    "Differences in income from work": [
      {t:"Differences in income from work by level of income", k:["level of income"]},
      {t:"Differences in income from work by occupation", k:["occupation"]},
      {t:"Differences in income from work by age", k:["age"]},
      {t:"Differences in income from work by gender", k:["gender"]},
      {t:"Differences in income from work by cultural background", k:["cultural background"]},
      {t:"Trends in the distribution of income from work over time", k:["Trends"]},
      {t:"Non-wage outcomes of employment", k:["Non-wage outcomes"]},
      {t:"The gender pay gap and its causes", k:["gender pay gap"]},
      {t:"Arguments for a more equitable distribution of income from work", k:["more equitable distribution"]},
      {t:"Arguments against a more equitable distribution of income from work", k:["Arguments against"]}
    ],
    "Labour market trends, equity & quality of life": [
      {t:"Labour market trends — unemployment and underemployment", k:["unemployment and underemployment"]},
      {t:"Labour market trends — the growth of part-time work", k:["part-time work"]},
      {t:"Labour market trends — casualisation of the workforce", k:["casualisation"]},
      {t:"Labour market trends — outsourcing, contracting and sub-contracting", k:["outsourcing"]},
      {t:"Labour market trends — the changing composition of the workforce", k:["changing composition"]},
      {t:"The relationship between work and quality of life", k:["quality of life"]},
      {t:"Living standards and the benefits of employment", k:["Living standards"]},
      {t:"The economic and social costs of unemployment", k:["costs of unemployment"]},
      {t:"Education, training and the development of human capital", k:["human capital"]},
      {t:"The effect of technological change on employment", k:["technological change"], x:true}
    ]
  },

  "Financial Markets": {
    "Role & types of financial markets": [
      {t:"The role of financial markets in the economy", k:["role of financial markets"]},
      {t:"Primary and secondary financial markets", k:["Primary and secondary"]},
      {t:"The market for consumer credit", k:["consumer credit"]},
      {t:"The market for housing loans", k:["housing loans"]},
      {t:"The market for business loans", k:["business loans"]},
      {t:"The short-term money market", k:["short-term money market"]},
      {t:"The bond market", k:["bond market"]},
      {t:"The market for financial futures and derivatives", k:["financial futures"]},
      {t:"The foreign exchange market", k:["foreign exchange market"]},
      {t:"Financial aggregates measured by the Reserve Bank — currency, broad money and credit", k:["currency, broad money and credit"]}
    ],
    "Borrowers, lenders, shares & regulation": [
      {t:"Borrowers in financial markets — individuals, business and government", k:["individuals, business and government"]},
      {t:"Factors affecting the demand for funds — the transactions motive", k:["transactions motive"]},
      {t:"Factors affecting the demand for funds — the speculative motive", k:["speculative motive"]},
      {t:"Financial innovation and its effect on the demand for funds", k:["Financial innovation"]},
      {t:"Lenders in financial markets, including international lenders", k:["Lenders"]},
      {t:"The share market — its role, function and effect on the economy", k:["share market"]},
      {t:"Domestic and global share markets", k:["Domestic and global"]},
      {t:"Bonds and the return to bondholders", k:["Bonds"]},
      {t:"Regulation of financial markets — the Reserve Bank of Australia", k:["Reserve Bank of Australia"]},
      {t:"Regulation of financial markets — the Australian Prudential Regulation Authority", k:["Australian Prudential Regulation Authority"]},
      {t:"Regulation of financial markets — the Australian Securities and Investments Commission", k:["Australian Securities and Investments Commission"]},
      {t:"Regulation of financial markets — the Australian Treasury and the Council of Financial Regulators", k:["Council of Financial Regulators"]}
    ],
    "Interest rates & the Reserve Bank": [
      {t:"Types of interest rates — short-term and long-term rates", k:["short-term and long-term"]},
      {t:"Types of interest rates — lending rates and borrowing rates", k:["lending rates and borrowing rates"]},
      {t:"Factors influencing the level of interest rates — the demand for and supply of funds", k:["demand for and supply of funds"]},
      {t:"Factors influencing the level of interest rates — expectations of inflation", k:["expectations of inflation"]},
      {t:"Factors influencing the level of interest rates — the degree of risk", k:["degree of risk"]},
      {t:"Factors influencing the level of interest rates — international interest rates", k:["international interest rates"]},
      {t:"The role of the Reserve Bank in determining the cash rate", k:["cash rate"]},
      {t:"Domestic market operations and the supply of exchange settlement funds", k:["Domestic market operations"]},
      {t:"The influence of the cash rate on other interest rates in the economy", k:["influence of the cash rate"]},
      {t:"The effect of interest rate changes on borrowers, savers and economic activity", k:["borrowers, savers"]}
    ]
  },

  "Government and the Economy": {
    "Role of government & market failure": [
      {t:"The functions of the three levels of government in Australia", k:["three levels of government"]},
      {t:"Constitutional powers over economic matters", k:["Constitutional powers"]},
      {t:"The size and structure of the public sector", k:["public sector"]},
      {t:"Market failure — the reasons for government intervention", k:["Market failure"]},
      {t:"Market failure — inequality in the distribution of income", k:["inequality in the distribution of income"]},
      {t:"Market failure — disadvantaged groups and relative poverty", k:["relative poverty"]},
      {t:"Market failure — externalities and the environment", k:["externalities"]},
      {t:"Externalities — pollution and climate change", k:["pollution and climate change"]},
      {t:"Market failure — the abuse of monopoly power", k:["monopoly power"]},
      {t:"Fluctuations in economic activity and the adverse effects of booms and recessions", k:["booms and recessions"], x:true}
    ],
    "Public goods & government intervention": [
      {t:"Government provision of goods and services", k:["provision of goods and services"]},
      {t:"Public goods and the free rider problem", k:["Public goods"]},
      {t:"Merit goods and their under-provision by the market", k:["Merit goods"]},
      {t:"Government-owned monopolies and their regulation", k:["Government-owned monopolies"]},
      {t:"Privatisation of government business enterprises", k:["Privatisation"]},
      {t:"Corporatisation of government business enterprises", k:["Corporatisation"]},
      {t:"Promoting competition in previously monopolised industries", k:["Promoting competition"]},
      {t:"Government business enterprises and their commercial objectives", k:["Government business enterprises"]},
      {t:"Stabilisation — the role of monetary policy in influencing economic activity", k:["monetary policy"]},
      {t:"Stabilisation — the role of fiscal policy in influencing economic activity", k:["fiscal policy"]},
      {t:"Environmental regulation and sustainability measures", k:["Environmental regulation"]}
    ],
    "Taxation, the budget & redistribution": [
      {t:"Reallocation of resources through taxation and expenditure", k:["Reallocation of resources"]},
      {t:"Types of taxes — direct and indirect taxation", k:["direct and indirect taxation"]},
      {t:"Types of taxes — progressive taxation", k:["progressive taxation"]},
      {t:"Types of taxes — regressive taxation", k:["regressive taxation"]},
      {t:"Types of taxes — proportional taxation", k:["proportional taxation"]},
      {t:"Types of government expenses — current, capital and transfer payments", k:["transfer payments"]},
      {t:"Redistribution of income through the tax and transfer system", k:["Redistribution of income"]},
      {t:"Social welfare payments and their targeting", k:["Social welfare payments"]},
      {t:"The budget process in Australia", k:["budget process"]},
      {t:"Types of budgets — surplus, balanced and deficit", k:["surplus, balanced and deficit"]},
      {t:"Sources of budget revenue", k:["budget revenue"]},
      {t:"Categories of budget expenses", k:["budget expenses"]},
      {t:"Interpreting Federal Budget data and predicting the impact of a deficit or surplus", k:["Federal Budget"]}
    ]
  }
};

// ---- flattened views used by the drills ----
const SYL_ITEMS = (() => {
  const out = [];
  for (const [topic, subs] of Object.entries(SYL_CONTENT)) {
    for (const [sub, items] of Object.entries(subs)) {
      items.forEach((it, i) => {
        out.push({ id: topic + '|' + sub + '|' + i, topic, sub, t: it.t,
                   k: it.k || [], x: !!it.x, subKey: topic + '|' + sub });
      });
    }
  }
  return out;
})();

const SYL_SUBS = (() => {
  const out = [];
  for (const [topic, subs] of Object.entries(SYL_CONTENT))
    for (const sub of Object.keys(subs)) out.push({ topic, sub, key: topic + '|' + sub });
  return out;
})();
