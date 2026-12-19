const entry=(id,zh,en,descriptionZh,descriptionEn,extra=[])=>({id,zh,en,descriptionZh,descriptionEn,aliases:[zh,en,...extra]})
export const consumerGlossary=[
 entry('consumption-bundle','消费束','Consumption bundle','把每一种商品的数量组成一个向量，例如 (6,4) 表示 6 份面包和 4 份牛奶。它是数量组合，不是支出金额。','A vector of quantities: (6,4) means six bread and four milk units. It describes quantities, not expenditures.',['最优消费束']),
 entry('budget-set','预算集合','Budget set','给定价格 p 和财富 w 时所有可负担的非负消费束：B(p,w)={x≥0:p·x≤w}。包括预算线下方和边界。','All affordable nonnegative bundles: B(p,w)={x≥0:p·x≤w}. It includes the interior and budget boundary.'),
 entry('budget-line','预算线','Budget line','恰好花完预算的消费束满足 p₁x₁+p₂x₂=w；横纵截距为 w/p₁ 与 w/p₂。','Bundles exhausting the budget satisfy p₁x₁+p₂x₂=w. Axis intercepts are w/p₁ and w/p₂.',['预算边界']),
 entry('utility','效用','Utility','代表偏好排序的数值标签。严格递增的变换不改变偏好；效用数字不自动表示幸福总量，也不能跨人比较。','A numerical representation of preference rankings. Strictly increasing transformations preserve preferences; utility is not a measurable amount of happiness or automatically comparable across people.'),
 entry('indifference-curve','无差异曲线','Indifference curve','令效用 u(x₁,x₂) 保持相同的消费束集合。在图上沿同一条曲线移动，偏好排序不变。','Bundles with the same utility u(x₁,x₂). Moving along one curve leaves the consumer indifferent.'),
 entry('utility-maximization','效用最大化','Utility maximization','在预算集合内选择效用最高的消费束；最优解可能有多个，应先把需求理解为对应。','Choose the highest-utility bundle in the budget set. There may be several maximizers, so demand is initially a correspondence.'),
 entry('marshallian-demand','马歇尔需求','Marshallian demand','给定价格与财富的效用最大化解 x(p,w)，又称瓦尔拉斯需求或非补偿需求。','The utility-maximizing choice x(p,w) at given prices and wealth; also Walrasian or uncompensated demand.'),
 entry('homogeneity-zero','零次齐次性','Degree-zero homogeneity','所有价格与财富同时乘同一个正数，预算集合和需求不变：x(tp,tw)=x(p,w)。它不同于只增加财富。','Multiplying every price and wealth by the same positive factor leaves the budget set and demand unchanged: x(tp,tw)=x(p,w). This differs from increasing wealth alone.',['零次齐次','同比缩放','Nominal scaling']),
 entry('compact-set','紧集','Compact set','在有限维欧氏空间中等价于闭且有界。连续函数在非空紧集上一定取得最大和最小值。','In finite-dimensional Euclidean space, a set is compact exactly when closed and bounded. A continuous function attains a maximum and minimum on a nonempty compact set.'),
 entry('cobb-douglas','Cobb–Douglas','Cobb–Douglas','本例 u=x₁^αx₂^(1−α)，0<α<1；正财富、正价格下，最优支出份额为 α 和 1−α。这是一个特定函数例子。','Here u=x₁^αx₂^(1−α), with 0<α<1. With positive wealth and prices, optimal expenditure shares are α and 1−α. This is a specific functional example.'),
]
