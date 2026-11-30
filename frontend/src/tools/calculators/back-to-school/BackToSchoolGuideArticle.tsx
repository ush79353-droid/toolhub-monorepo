import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BACK_TO_SCHOOL_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function BackToSchoolGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Back to School Calculator – School Shopping Budget Planner
      </h2>
      <p className={p}>
        Plan clothing, electronics, shoes, supplies, and miscellaneous school
        costs against a planned budget. Track discounts, savings goals, and a
        simple shopping checklist. Figures are planning estimates—not a school
        invoice or guarantee of store prices.
      </p>

      <h2 id="what" className={h2}>
        What Is a Back to School Calculator?
      </h2>
      <p className={p}>
        An interactive worksheet that totals itemized school shopping by
        category, compares spending with your planned budget, and optionally
        estimates weekly savings before a school start date.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Does Back-to-School Shopping Cost?
      </h2>
      <p className={p}>
        Totals depend on required lists, grade level, and local prices. Build
        from your own line items rather than assuming a single national
        average.
      </p>

      <h2 id="expenses" className={h2}>
        Understanding School Shopping Expenses
      </h2>
      <p className={p}>
        Most families group spending into clothing/accessories, electronics,
        footwear, classroom supplies, and miscellaneous fees or transport.
        Separating categories reveals which area drives the total.
      </p>

      <h2 id="create-budget" className={h2}>
        How to Create a Back-to-School Budget
      </h2>
      <p className={p}>
        Choose a planned budget and currency label, add students, list items
        with quantity and price, apply discounts, then watch remaining budget
        and utilization update live.
      </p>

      <h2 id="clothing" className={h2}>
        Planning School Clothing Expenses
      </h2>
      <p className={p}>
        Inventory what still fits, then price uniforms or everyday school
        clothes. Include socks, belts, and bags if they are part of your plan.
      </p>

      <h2 id="uniforms" className={h2}>
        Estimating School Uniform Costs
      </h2>
      <p className={p}>
        Multiply each required piece by quantity and price. Spare sets increase
        quantity; discounts reduce net cost after percent and optional fixed
        off.
      </p>

      <h2 id="shoes" className={h2}>
        Budgeting for School Shoes
      </h2>
      <p className={p}>
        Separate school, sports, and indoor pairs when the school requires
        them. Durable footwear often lasts more than one term—adjust quantity
        accordingly.
      </p>

      <h2 id="electronics" className={h2}>
        School Electronics and Technology Expenses
      </h2>
      <p className={p}>
        Add laptops, tablets, calculators, or headphones only when needed. Do
        not treat expensive devices as mandatory defaults.
      </p>

      <h2 id="supplies-list" className={h2}>
        School Supplies Shopping Checklist
      </h2>
      <p className={p}>
        Start from the class list: notebooks, pens, folders, art kits, lunch
        boxes, and water bottles. Mark items purchased in the checklist so
        remaining spend stays visible.
      </p>

      <h2 id="stationery" className={h2}>
        Estimating Stationery Expenses
      </h2>
      <p className={p}>
        Stationery is usually low unit price but high quantity. Enter packs
        realistically and reuse unfinished supplies from last year when
        possible.
      </p>

      <h2 id="backpacks" className={h2}>
        School Backpacks and Accessories
      </h2>
      <p className={p}>
        Include backpacks under clothing/accessories or miscellaneous
        accessories. One sturdy bag often costs more than many pens—budget
        deliberately.
      </p>

      <h2 id="multiple" className={h2}>
        How to Plan for Multiple Children
      </h2>
      <p className={p}>
        Set the student count and enter combined purchases. Cost per student is
        total ÷ students—an average that helps compare siblings, not a mandate
        that each child costs the same.
      </p>

      <h2 id="elementary" className={h2}>
        Budgeting for Elementary School
      </h2>
      <p className={p}>
        Lists often emphasize basic stationery, a bag, and clothing. Electronics
        are frequently optional unless the school specifies devices.
      </p>

      <h2 id="middle" className={h2}>
        Budgeting for Middle School
      </h2>
      <p className={p}>
        Expect more subject notebooks, PE gear, and sometimes a scientific
        calculator. Recheck lists each year.
      </p>

      <h2 id="high" className={h2}>
        Budgeting for High School
      </h2>
      <p className={p}>
        Subject-specific materials and optional tech can raise totals. Prioritize
        required items before electives and accessories.
      </p>

      <h2 id="college" className={h2}>
        Budgeting for College Students
      </h2>
      <p className={p}>
        College budgets may include textbooks, dorm or commute costs, and
        devices. Keep one-time setup costs separate from recurring weekly or
        monthly fees in miscellaneous.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Back-to-School Expenses
      </h2>
      <p className={p}>
        Reuse, compare unit prices, buy only listed essentials first, and use
        discounts without stacking them into negative line totals.
      </p>

      <h2 id="new-used" className={h2}>
        Buying New vs. Second-Hand School Supplies
      </h2>
      <p className={p}>
        Used bags, calculators, or clothing can cut cost when condition is
        acceptable. Enter the price you will actually pay.
      </p>

      <h2 id="compare" className={h2}>
        How to Compare School Shopping Prices
      </h2>
      <p className={p}>
        Match brand/size, include fees, and compare after-discount totals. Update
        this planner with the winning quote.
      </p>

      <h2 id="discounts" className={h2}>
        Understanding Discounts and Sales
      </h2>
      <p className={p}>
        Percent discount applies to Q×P; an optional fixed discount subtracts
        afterward and cannot drive the line below zero. Total discount savings
        show list price avoided.
      </p>

      <h2 id="checklist" className={h2}>
        How to Build a School Shopping Checklist
      </h2>
      <p className={p}>
        Each line item is a checklist row. Export CSV if you want an offline
        list. Purchased flags are for progress—not proof of payment.
      </p>

      <h2 id="save-weeks" className={h2}>
        How to Save Money Before School Starts
      </h2>
      <p className={p}>
        Savings still needed = max(0, total − current savings). With a future
        start date, weekly target = needed ÷ weeks remaining.
      </p>

      <h2 id="total" className={h2}>
        How to Calculate Your Total School Budget
      </h2>
      <p className={p}>
        Total = clothing + electronics + shoes + supplies + miscellaneous.
        Remaining = planned − total. Utilization = total ÷ planned × 100 when
        planned &gt; 0.
      </p>

      <h2 id="overspend" className={h2}>
        How to Avoid Overspending
      </h2>
      <p className={p}>
        Watch the status message, cut optional lines when over budget, and shop
        with the checklist rather than open-ended browsing.
      </p>

      <h2 id="example" className={h2}>
        Example Back-to-School Budget
      </h2>
      <p className={p}>
        Planned PKR 50,000 for 2 students with clothing 15,000, electronics
        8,000, shoes 7,000, supplies 10,000, and miscellaneous 5,000 → total
        45,000, remaining 5,000, utilization 90%, about 22,500 per student.
      </p>

      <h2 id="essential" className={h2}>
        Essential vs. Optional School Purchases
      </h2>
      <p className={p}>
        Essentials cover the school list and daily needs. Optional upgrades can
        wait until remaining budget is comfortable.
      </p>

      <h2 id="mistakes" className={h2}>
        Common School Shopping Budget Mistakes
      </h2>
      <p className={p}>
        Ignoring fees, double-counting siblings, treating weekly fares as
        one-time amounts, or dividing by a zero budget. This tool flags zero
        utilization and converts recurring misc periods explicitly.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc pl-5`}>
        <li>
          <Link href="/tools/discount-calculator" className="text-primary">
            Discount Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/savings-calculator" className="text-primary">
            Savings Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/budget-calculator" className="text-primary">
            Budget Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/percentage-discount-calculator"
            className="text-primary"
          >
            Percentage Discount Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/sales-tax-calculator" className="text-primary">
            Sales Tax Calculator
          </Link>
        </li>
      </ul>

      <h2 id="bts-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...BACK_TO_SCHOOL_FAQS]} />
      </div>
    </article>
  );
}
