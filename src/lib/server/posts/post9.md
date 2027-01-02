---
id: '7e524f53-c7e3-4e90-b5aa-836583bdb44e'
date: 2026-12-29
title: 'The Late, the Early and the Missing - Eventual Consistency for Analytics'
summary: 'Imagine you organise a fancy dinner. However, some guests do not arrive on time. Are they stuck in traffic or did they forget altogether? You could give them a call but the food will be ready shortly and you don''t want to keep your other guests waiting. Are the missing guests really that essential? Now replace guests with data items and the dinner party with a business report and you have a good grasp of this article''s main topic.'
---

_An eventually consistent system ensures that if no new updates are made to a given data item, eventually all read accesses to that item will return the last updated value._

Eventual Consistency has been a hot topic for distributed software systems for decades already. It is of great help in decoupling systems and making them scalable. For instance, an article description can be changed in the database while a customer is currently finishing an online order of this very article. The customer will see the updated description either in the next step of the checkout process, the final order confirmation or never, depending on the implementation. 

Ever since distributed systems made their debut in data solutions, we have been bound to discuss the same issues in analytics as well. How much consistency should we enforce across data products and how much can we leave to the consumer? Let's have a closer look!

## Asynchronous Life 

We find countless examples of imperfect data replicas in our everyday life. A simple one is articles in stock at a store. A shop might advertise a brand-new item or discount for the first fifty customers. If the advertisement is successful in bringing customers to the shop, it will necessarily still be observable even though the item is sold out or more than fifty customers have already completed a purchase - rendering the offer out of sync.

![Eventual Consistency in Real Life](/img/post9/shoe_store.png)

We encounter similar challenges in analytics. Given that the shoe store requires reporting about sales in recent periods, it is safe to assume that we will need data about purchases made as well as information about available products, especially if we want the report to help in finding the most successful products. 

![Foreign Keys in Asynchronous Data Products](/img/post9/synch_dilemma.png)

Assuming a decentralized data solution with independent domains, we can imagine an environment as depicted above. There is a domain for orders with a purchase table which references products from a product table that is maintained by a different domain team. Now since these domains operate independently of each other, they each might have different approaches to presenting their respective data. In particular, there is no guarantee that both the purchase table and the product table represent the same point in time. This in turn can lead to purchase entries without the corresponding product being available in the product table.

So what exactly is out of sync here? Let's start with data freshness. How far behind the shop's order system is our purchase table? Whether the purchase and product tables reflect the state of the shop at the same point in time is a question of point-in-time consistency. And whether every purchase references an existing entry in the product table is a question of referential integrity.

Suppose the product table is a day behind. As long as we only sell products that were already in the table yesterday, every purchase can still have a valid reference. Sell the first pair of a brand-new sneaker today and we might have to wait for the next product update to find a match. Even if both tables eventually catch up with their respective sources, that alone doesn't guarantee a match at the time we run our report.

But how can these two data sources nevertheless be combined for the sales report? Let's look at two different methods.

## Layer-Based Synchronicity

Centralized data platforms are often organised in synchronous layers. By synchronicity I mean that we coordinate when we load the data and when we make it available for further processing. Often data is ingested in a so-called staging layer. Data is then cleaned and served in a uniform way within the core layer and finally made available as data marts in a presentation layer. Coordination as described above often already occurs in the staging layer but is usually at the very least present in the core layer.

Similar measures can be taken in a decentralised setting. Data products are still often thought of in layers, albeit with a different meaning. Bronze, Silver and Gold usually denote the degree of data refinement. These layers usually are closer to metadata - categories for data products - than they are to technical layers. Nevertheless, we can use them the same way: we enforce synchronicity across them. For each layer, we decide on a data freshness SLA and make sure that all data products run accordingly. Bronze products might need to run daily at 3:00 AM or every two hours, depending on the setting. We just need to find the lowest common denominator for frequency and set up the schedules.

This approach is often welcomed by data teams simply because it's similar to how data pipelines used to work. However, we can also look at eventual consistency as a possible advantage rather than an issue to solve.

## Embrace Asynchronicity

Remember our problem scenario: we want to compute a sales report using product and purchase data, but it could happen that purchases reference products that are not yet available in the respective data product. 

Up until now, we immediately assumed the need to resolve this inconsistency - but do we really? We didn't talk an awful lot about the details of the sales report but maybe we should. What is its main purpose? 


### Scenario 1: Find product candidates to discontinue

Imagine product management would like to find badly performing products with little to no sales in recent months. Using this data, they can decide which products to remove from shelves or which contracts to cancel at the next renewal period. It should be clear that products that are not showing up yet because they have only just been added to the portfolio will not be relevant for this question. Thus purchases without a proper product reference can simply be discarded.

### Scenario 2: Weekly sales numbers with drill-down

Maybe the sales team needs the report to analyse purchases over time to make sure it hits its quarterly goals and can initiate countermeasures if necessary. Naturally, products can be used to aggregate numbers in this context and to generate insights. So can location, marketing campaigns, seasonal purchasing behaviour and many other factors. With this goal in mind, every data entry in the purchase table is valuable. Missing product references can easily be attributed to an 'undefined' product to make it transparent for analysis. 

### Scenario 3: One-Off report to measure success of the marketing campaign

As described above, the shop actually started advertising a new kind of sneaker and now marketing wants to see first indicators of whether the campaign brought people into their stores. Of course, we need to have the shoe in our product table to generate such a report. Otherwise the report will be of no use. In this scenario, we want to make sure that we update the product data as soon as the new model is listed and combine it with all the sales data we get.

![Scenario Overview](/img/post9/missing_reference.png)

So do we need to wait for the product table? It depends! What changes from one scenario to the next is what we need to know about a purchase before we can use it. Assigning it to an 'undefined' product lets us count it towards total sales. It doesn't tell us which sneaker we sold. Only the consumer can tell us whether that distinction matters for the report. Enforcing synchronous data early on favours some use cases while rendering others much more difficult to achieve.

## But I Really Need Synchronous Data!

You might well do! If your report needs both tables as they stood at midnight, you'll want to check that both data products can provide that snapshot before you publish it. But should the sales team have to wait for the product table before they can get their weekly sales figures?

I'd leave that decision as close to the consumer as possible. The team building your report can coordinate the two inputs it needs while other consumers continue to use the purchase data as soon as it's available. As seen before, this approach requires a mindset shift and possibly also upskilling but comes with a bunch of other upsides as well.

### Error Handling

Maybe the new sneaker is not present in the product table yet because of a data validation issue rather than different loading cycles. It might have accidentally received a duplicate product ID. By enforcing consistency, we have to discard perfectly fine purchase data because of an unrelated error even though other reports would prefer to have the latest data. Going further, a widespread issue in the product data could lead to all purchase data not being available for some time, simply because its references can temporarily not be resolved. When we embrace asynchronicity, the negative effects of data issues and technical problems are much more contained. 

### Orchestration

Data quite naturally has different life cycles. Product updates tend to be inserted in batches during off-hours. On the other hand, purchase data is generated constantly and could technically be streamed with near-real-time frequency into analytical solutions. By insisting on data synchronicity, we couple life cycles together, often with negative consequences. Keeping them independent, on the other hand, forms the foundation to serve different data needs. If we stream purchase data, intra-day reporting is possible without forcing useless updates every couple of minutes to a product database.

### Communication Decoupling

Finally, asynchronicity does not only decouple data products on a technical level. It enables data teams to serve purposeful data products in an autonomous way. Enforced synchronicity, on the other hand, requires close alignment across large groups of teams. Coordination has to take place across whole layers as well as between different customers in order to sufficiently serve different - and often contradicting - data needs.

So what about our dinner guests? If the person bringing dessert is stuck in traffic, would you let the soup go cold? And what if you're throwing a surprise birthday party and it's the birthday girl who's running late? Before you make all your guests wait, ask them who they actually need at the table. Some of them might be quite happy to get started!

![Tardiness at Dinner handled differently](/img/post9/dinner.png)
