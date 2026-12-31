---
id: '7e524f53-c7e3-4e90-b5aa-836583bdb44e'
date: 2026-12-29
title: 'Eventual Consistency for Analytics'
summary: 'Imagine you organise a fancy dinner. However, some guests do not arrive on time. Are they stuck in traffic or did they forget altogether? You could give them a call but the food will be ready shortly and you don`t want to keep your other guests waiting. Are the missing guests really that essential? Now replace guests with data items and the dinner-party with a business report and you have a good grasp about this articles main topic.'
---

_An eventually consistent system ensures that if no new updates are made to a given data item, eventually all read accesses to that item will return the last updated value._

Eventual Consistency has been a hot topic for distributed software systems for decades already. It is of great help in decoupling systems and making them scalable. For instance, an article description can be changed in the database while a customer is currently finishing an online order of this very article. The customer will see the updated description either in the next step of the checkout process, the final order confirmation or never, depending on the implementation. 

Ever since distributed systems have made their debut in data solutions, we are bound to discuss the same issues in analytics as well. What consistency model do we enforce within a single data product and across multiple ones? How do we guarantee this model and how can consumers best work with it? Let's have a closer look!

## Asynchronous Life 

We find countless examples of imperfect data replicas in our everyday life. A simple one is articles in stock at a store. A shop might advertise a brand-new item or discount for the first fifty customers. If the advertisement is successful in bringing customers to the shop, it will necessarily still be observable even though the item is sold out or more than fifty customers have already completed a purchase - rendering the offer out of sync.

![Eventual Consistency in Real Life](/img/post9/shoe_store.png)

We encounter similar challenges in analytics. Given that the shoe store requires reporting about sales in recent periods, it is safe to assume that we will need data about purchases made as well as information about available products. Especially if we want the report to help in finding the most successful products. 

![Foreign Keys in Asynchronous Data Products](/img/post9/synch_dilemma.png)

Assuming a decentralized data solution with independenct domains, we can imagine an environment as depicted above. There is a domain for orders with a purchase table which references products from a product table that is maintained by a different domain team. Now since these domains operate independently of each other, they each might have different approaches of presenting their respective data. In particular, there is no guarantee that both the purchase table and the product table represent the same point in time. This in turn can lead to purchase entries without the corresponding product being available in the product table. 

But how can these two data sources nevertheless be combined for the sales report? Let's look at two different methods.

## Traditional Solution

## Synchronous Consumers

### Error Handling

### Orchestration

### Life Cycling