const DATA={
  "chapters": [
    {
      "id": 1,
      "title": "Database fundamentals and keys",
      "topics": [],
      "examples": []
    },
    {
      "id": 2,
      "title": "Constraints and ER modeling",
      "topics": [],
      "examples": []
    },
    {
      "id": 3,
      "title": "Normalization",
      "topics": [],
      "examples": []
    },
    {
      "id": 4,
      "title": "Transactions and concurrency",
      "topics": [],
      "examples": []
    },
    {
      "id": 5,
      "title": "Indexing, storage and optimization",
      "topics": [],
      "examples": []
    },
    {
      "id": 6,
      "title": "Security, recovery and distributed databases",
      "topics": [],
      "examples": []
    },
    {
      "id": 7,
      "title": "SQL fundamentals and functions",
      "topics": [],
      "examples": []
    },
    {
      "id": 8,
      "title": "Aggregation, joins and subqueries",
      "topics": [],
      "examples": []
    },
    {
      "id": 9,
      "title": "Windows, CTEs, views and stored programs",
      "topics": [],
      "examples": []
    },
    {
      "id": 10,
      "title": "SQL coding practice: reference schema",
      "topics": [],
      "examples": []
    },
    {
      "id": 19,
      "title": "Final revision: common interview traps",
      "topics": [],
      "examples": []
    }
  ],
  "questions": [
    {
      "id": 1,
      "title": "Highest salary",
      "category": "Salary and ranking questions",
      "hint": "MAX ignores NULL and returns the maximum salary.",
      "sql": "SELECT MAX(salary) FROM Employee;"
    },
    {
      "id": 2,
      "title": "Second-highest distinct salary",
      "category": "Salary and ranking questions",
      "hint": "Find the maximum below the overall maximum; returns NULL if absent.",
      "sql": "SELECT MAX(salary) FROM Employee\nWHERE salary < (SELECT MAX(salary) FROM Employee);"
    },
    {
      "id": 3,
      "title": "Nth-highest distinct salary",
      "category": "Salary and ranking questions",
      "hint": "DENSE_RANK handles ties without gaps. Replace 3 with N.",
      "sql": "WITH r AS (SELECT salary, DENSE_RANK() OVER\n(ORDER BY salary DESC) AS rk FROM Employee\nWHERE salary IS NOT NULL)\nSELECT DISTINCT salary FROM r WHERE rk = 3;"
    },
    {
      "id": 4,
      "title": "Top three distinct salaries",
      "category": "Salary and ranking questions",
      "hint": "Remove duplicates before limiting.",
      "sql": "SELECT DISTINCT salary FROM Employee\nWHERE salary IS NOT NULL ORDER BY salary DESC LIMIT 3;"
    },
    {
      "id": 5,
      "title": "Highest-paid employees per department",
      "category": "Salary and ranking questions",
      "hint": "Rank within each department; include ties.",
      "sql": "WITH r AS (SELECT e.*, DENSE_RANK() OVER\n(PARTITION BY dept_id ORDER BY salary DESC) AS rk\nFROM Employee e WHERE salary IS NOT NULL)\nSELECT * FROM r WHERE rk = 1;"
    },
    {
      "id": 6,
      "title": "Second-highest salary per department",
      "category": "Salary and ranking questions",
      "hint": "Rank distinct salary levels within each department.",
      "sql": "WITH r AS (SELECT dept_id, salary, DENSE_RANK() OVER\n(PARTITION BY dept_id ORDER BY salary DESC) AS rk\nFROM Employee WHERE salary IS NOT NULL)\nSELECT DISTINCT dept_id, salary FROM r WHERE rk = 2;"
    },
    {
      "id": 7,
      "title": "Top three employees per department",
      "category": "Salary and ranking questions",
      "hint": "ROW_NUMBER returns at most three employees; use DENSE_RANK for ties.",
      "sql": "WITH r AS (SELECT e.*, ROW_NUMBER() OVER\n(PARTITION BY dept_id ORDER BY salary DESC,id) AS rn\nFROM Employee e WHERE salary IS NOT NULL)\nSELECT * FROM r WHERE rn <= 3;"
    },
    {
      "id": 8,
      "title": "Employees above company average",
      "category": "Salary and ranking questions",
      "hint": "Scalar subquery computes one average.",
      "sql": "SELECT * FROM Employee\nWHERE salary > (SELECT AVG(salary) FROM Employee);"
    },
    {
      "id": 9,
      "title": "Employees above department average",
      "category": "Salary and ranking questions",
      "hint": "Correlate the average with the outer department.",
      "sql": "SELECT * FROM Employee e WHERE salary >\n(SELECT AVG(salary) FROM Employee x\nWHERE x.dept_id = e.dept_id);"
    },
    {
      "id": 10,
      "title": "Employees earning more than managers",
      "category": "Salary and ranking questions",
      "hint": "Self join using manager_id.",
      "sql": "SELECT e.name, m.name AS manager FROM Employee e\nJOIN Employee m ON e.manager_id=m.id\nWHERE e.salary > m.salary;"
    },
    {
      "id": 11,
      "title": "Find duplicate records by email",
      "category": "Duplicates and missing records",
      "hint": "Group by the business key and retain repeated values.",
      "sql": "SELECT email, COUNT(*) AS n FROM Employee\nWHERE email IS NOT NULL GROUP BY email HAVING COUNT(*) > 1;"
    },
    {
      "id": 12,
      "title": "Delete duplicates, keeping smallest ID",
      "category": "Duplicates and missing records",
      "hint": "MySQL self-join delete. Preview with SELECT first and check foreign keys. SQLite solution uses equivalent syntax.",
      "sql": "DELETE FROM Employee WHERE email IS NOT NULL AND id NOT IN (SELECT MIN(id) FROM Employee WHERE email IS NOT NULL GROUP BY email);"
    },
    {
      "id": 13,
      "title": "Find unique records",
      "category": "Duplicates and missing records",
      "hint": "HAVING count = 1 finds emails occurring exactly once, unlike DISTINCT.",
      "sql": "SELECT email FROM Employee WHERE email IS NOT NULL\nGROUP BY email HAVING COUNT(*)=1;"
    },
    {
      "id": 14,
      "title": "Employees with same salary",
      "category": "Duplicates and missing records",
      "hint": "Find salary groups with more than one member.",
      "sql": "SELECT * FROM Employee WHERE salary IN\n(SELECT salary FROM Employee GROUP BY salary\nHAVING COUNT(*)>1);"
    },
    {
      "id": 15,
      "title": "Duplicate email addresses",
      "category": "Duplicates and missing records",
      "hint": "Return only repeated non-null addresses.",
      "sql": "SELECT email FROM Employee WHERE email IS NOT NULL\nGROUP BY email HAVING COUNT(*)>1;"
    },
    {
      "id": 16,
      "title": "Missing numbers in a sequence",
      "category": "Duplicates and missing records",
      "hint": "Generate expected values 1 through 100, then anti-join.",
      "sql": "WITH RECURSIVE seq AS (\nSELECT 1 AS n UNION ALL SELECT n+1 FROM seq WHERE n<100)\nSELECT n FROM seq s WHERE NOT EXISTS\n(SELECT 1 FROM Numbers x WHERE x.n=s.n);"
    },
    {
      "id": 17,
      "title": "Records in one table but not another",
      "category": "Duplicates and missing records",
      "hint": "Example: customer IDs with no order.",
      "sql": "SELECT id FROM Customer c WHERE NOT EXISTS\n(SELECT 1 FROM Orders o WHERE o.customer_id=c.id);"
    },
    {
      "id": 18,
      "title": "Common records between tables",
      "category": "Duplicates and missing records",
      "hint": "Return distinct customer IDs appearing in both tables.",
      "sql": "SELECT DISTINCT c.id FROM Customer c\nJOIN Orders o ON o.customer_id=c.id;"
    },
    {
      "id": 19,
      "title": "Employees with department names",
      "category": "Joins and relationships",
      "hint": "Inner join returns assigned employees with matching departments.",
      "sql": "SELECT e.name,d.name AS department FROM Employee e\nJOIN Department d ON e.dept_id=d.id;"
    },
    {
      "id": 20,
      "title": "Employees without departments",
      "category": "Joins and relationships",
      "hint": "LEFT JOIN retains employees even without a match.",
      "sql": "SELECT e.* FROM Employee e LEFT JOIN Department d\nON e.dept_id=d.id WHERE d.id IS NULL;"
    },
    {
      "id": 21,
      "title": "Departments without employees",
      "category": "Joins and relationships",
      "hint": "Anti-join from Department.",
      "sql": "SELECT d.* FROM Department d WHERE NOT EXISTS\n(SELECT 1 FROM Employee e WHERE e.dept_id=d.id);"
    },
    {
      "id": 22,
      "title": "Employees and managers",
      "category": "Joins and relationships",
      "hint": "LEFT self join includes top-level managers.",
      "sql": "SELECT e.name,m.name AS manager FROM Employee e\nLEFT JOIN Employee m ON e.manager_id=m.id;"
    },
    {
      "id": 23,
      "title": "Customers who never ordered",
      "category": "Joins and relationships",
      "hint": "NOT EXISTS avoids NULL pitfalls.",
      "sql": "SELECT c.* FROM Customer c WHERE NOT EXISTS\n(SELECT 1 FROM Orders o WHERE o.customer_id=c.id);"
    },
    {
      "id": 24,
      "title": "Customers who placed multiple orders",
      "category": "Joins and relationships",
      "hint": "Group by customer ID and count orders.",
      "sql": "SELECT customer_id,COUNT(*) FROM Orders\nGROUP BY customer_id HAVING COUNT(*)>1;"
    },
    {
      "id": 25,
      "title": "Products never sold",
      "category": "Joins and relationships",
      "hint": "Check absence from order lines.",
      "sql": "SELECT p.* FROM Product p WHERE NOT EXISTS\n(SELECT 1 FROM OrderItems i WHERE i.product_id=p.id);"
    },
    {
      "id": 26,
      "title": "Matching and nonmatching records",
      "category": "Joins and relationships",
      "hint": "Emulate full outer join in MySQL; second branch only unmatched rows.",
      "sql": "SELECT e.id AS emp_id,d.id AS dept_id FROM Employee e\nLEFT JOIN Department d ON e.dept_id=d.id\nUNION ALL\nSELECT e.id,d.id FROM Department d LEFT JOIN Employee e\nON e.dept_id=d.id WHERE e.id IS NULL;"
    },
    {
      "id": 27,
      "title": "Customers who purchased every product",
      "category": "Joins and relationships",
      "hint": "Double NOT EXISTS expresses relational division; empty catalog matches all.",
      "sql": "SELECT c.* FROM Customer c WHERE NOT EXISTS (\nSELECT 1 FROM Product p WHERE NOT EXISTS (\nSELECT 1 FROM Orders o JOIN OrderItems i ON i.order_id=o.id\nWHERE o.customer_id=c.id AND i.product_id=p.id));"
    },
    {
      "id": 28,
      "title": "Count employees in each department",
      "category": "Aggregation and grouping",
      "hint": "COUNT(e.id) gives zero for empty departments.",
      "sql": "SELECT d.id,d.name,COUNT(e.id) AS n FROM Department d\nLEFT JOIN Employee e ON e.dept_id=d.id GROUP BY d.id,d.name;"
    },
    {
      "id": 29,
      "title": "Total salary by department",
      "category": "Aggregation and grouping",
      "hint": "SUM aggregates salary per group.",
      "sql": "SELECT dept_id,SUM(salary) FROM Employee GROUP BY dept_id;"
    },
    {
      "id": 30,
      "title": "Average salary by department",
      "category": "Aggregation and grouping",
      "hint": "AVG ignores NULL salaries.",
      "sql": "SELECT dept_id,AVG(salary) FROM Employee GROUP BY dept_id;"
    },
    {
      "id": 31,
      "title": "Departments with more than five employees",
      "category": "Aggregation and grouping",
      "hint": "HAVING filters the grouped count.",
      "sql": "SELECT dept_id,COUNT(*) FROM Employee\nGROUP BY dept_id HAVING COUNT(*)>5;"
    },
    {
      "id": 32,
      "title": "Department with highest average salary",
      "category": "Aggregation and grouping",
      "hint": "Order grouped averages; LIMIT returns one, with ID tie-break.",
      "sql": "SELECT dept_id,AVG(salary) AS av FROM Employee\nGROUP BY dept_id HAVING COUNT(salary)>0\nORDER BY av DESC,dept_id LIMIT 1;"
    },
    {
      "id": 33,
      "title": "Total order amount per customer",
      "category": "Aggregation and grouping",
      "hint": "LEFT JOIN includes customers with no orders.",
      "sql": "SELECT c.id,c.name,COALESCE(SUM(o.amount),0) AS total\nFROM Customer c LEFT JOIN Orders o ON o.customer_id=c.id\nGROUP BY c.id,c.name;"
    },
    {
      "id": 34,
      "title": "Customers spending over 10000",
      "category": "Aggregation and grouping",
      "hint": "Filter after summing amounts.",
      "sql": "SELECT customer_id,SUM(amount) AS total FROM Orders\nGROUP BY customer_id HAVING SUM(amount)>10000;"
    },
    {
      "id": 35,
      "title": "Most frequently purchased product",
      "category": "Aggregation and grouping",
      "hint": "Define frequency as number of distinct orders.",
      "sql": "SELECT product_id,COUNT(DISTINCT order_id) AS n\nFROM OrderItems GROUP BY product_id ORDER BY n DESC,product_id\nLIMIT 1;"
    },
    {
      "id": 36,
      "title": "Least frequently purchased product",
      "category": "Aggregation and grouping",
      "hint": "Include products with zero orders.",
      "sql": "SELECT p.id,COUNT(DISTINCT i.order_id) AS n FROM Product p\nLEFT JOIN OrderItems i ON i.product_id=p.id\nGROUP BY p.id ORDER BY n,p.id LIMIT 1;"
    },
    {
      "id": 37,
      "title": "Percentage contribution to sales",
      "category": "Aggregation and grouping",
      "hint": "Window SUM over grouped totals provides the denominator.",
      "sql": "SELECT customer_id,SUM(amount) AS total,\nROUND(100.0*SUM(amount)/NULLIF(SUM(SUM(amount)) OVER (),0),2)\nAS pct FROM Orders GROUP BY customer_id;"
    },
    {
      "id": 38,
      "title": "Employees hired this year",
      "category": "Dates and time",
      "hint": "Use a half-open date range for index-friendly filtering. SQLite solution uses equivalent syntax.",
      "sql": "SELECT * FROM Employee WHERE hire_date >= date('now','start of year') AND hire_date < date('now','start of year','+1 year');"
    },
    {
      "id": 39,
      "title": "Employees hired in last 30 days",
      "category": "Dates and time",
      "hint": "Rolling 30-day interval up to now. SQLite solution uses equivalent syntax.",
      "sql": "SELECT * FROM Employee WHERE hire_date BETWEEN date('now','-30 days') AND date('now');"
    },
    {
      "id": 40,
      "title": "Employee experience in years",
      "category": "Dates and time",
      "hint": "TIMESTAMPDIFF returns completed years. SQLite solution uses equivalent syntax.",
      "sql": "SELECT name, CAST(strftime('%Y','now') AS INTEGER)-CAST(strftime('%Y',hire_date) AS INTEGER)-(strftime('%m-%d','now')<strftime('%m-%d',hire_date)) AS experience FROM Employee;"
    },
    {
      "id": 41,
      "title": "Monthly sales totals",
      "category": "Dates and time",
      "hint": "Group by year and month to avoid combining years. SQLite solution uses equivalent syntax.",
      "sql": "SELECT strftime('%Y-%m',order_date) AS month,SUM(amount)\nFROM Orders GROUP BY month ORDER BY month;"
    },
    {
      "id": 42,
      "title": "Yearly revenue",
      "category": "Dates and time",
      "hint": "Group by calendar year. SQLite solution uses equivalent syntax.",
      "sql": "SELECT strftime('%Y',order_date) AS yr,SUM(amount) FROM Orders\nGROUP BY yr ORDER BY yr;"
    },
    {
      "id": 43,
      "title": "Customers who ordered in 2025",
      "category": "Dates and time",
      "hint": "Use inclusive start and exclusive end.",
      "sql": "SELECT DISTINCT c.id,c.name FROM Customer c JOIN Orders o\nON c.id=o.customer_id WHERE o.order_date >= '2025-01-01'\nAND o.order_date < '2026-01-01';"
    },
    {
      "id": 44,
      "title": "First and last order dates",
      "category": "Dates and time",
      "hint": "MIN and MAX per customer.",
      "sql": "SELECT customer_id,MIN(order_date),MAX(order_date)\nFROM Orders GROUP BY customer_id;"
    },
    {
      "id": 45,
      "title": "Consecutive login dates",
      "category": "Dates and time",
      "hint": "Deduplicate days before LAG; return the second day of each pair. SQLite solution uses equivalent syntax.",
      "sql": "WITH d AS (SELECT DISTINCT user_id,DATE(login_date) AS dt FROM Login),\nr AS (SELECT d.*,LAG(dt) OVER(PARTITION BY user_id ORDER BY dt) p\nFROM d) SELECT user_id,dt FROM r WHERE julianday(dt)-julianday(p)=1;"
    },
    {
      "id": 46,
      "title": "Customers active in consecutive months",
      "category": "Dates and time",
      "hint": "Compare distinct month numbers per customer. SQLite solution uses equivalent syntax.",
      "sql": "WITH m AS (SELECT DISTINCT customer_id,\nCAST(strftime('%Y',order_date) AS INTEGER)*12+CAST(strftime('%m',order_date) AS INTEGER) AS mo FROM Orders),\nr AS (SELECT m.*,LAG(mo) OVER(PARTITION BY customer_id ORDER BY mo) p\nFROM m) SELECT DISTINCT customer_id FROM r WHERE mo-p=1;"
    },
    {
      "id": 47,
      "title": "Month-over-month revenue growth",
      "category": "Dates and time",
      "hint": "Join to exactly the previous calendar month; missing month gives NULL. SQLite solution uses equivalent syntax.",
      "sql": "WITH m AS (SELECT CAST(strftime('%Y',order_date) AS INTEGER)*12+CAST(strftime('%m',order_date) AS INTEGER) mo,\nSUM(amount) total FROM Orders GROUP BY mo)\nSELECT a.mo,a.total,100.0*(a.total-b.total)/NULLIF(b.total,0) growth\nFROM m a LEFT JOIN m b ON b.mo=a.mo-1 ORDER BY a.mo;"
    },
    {
      "id": 48,
      "title": "Rank employees by salary",
      "category": "Window function questions",
      "hint": "RANK skips positions after ties.",
      "sql": "SELECT name,salary,RANK() OVER(ORDER BY salary DESC) AS rk\nFROM Employee WHERE salary IS NOT NULL;"
    },
    {
      "id": 49,
      "title": "Running total of sales",
      "category": "Window function questions",
      "hint": "Use unique ordering and explicit ROWS frame.",
      "sql": "SELECT id,order_date,amount,SUM(amount) OVER(\nORDER BY order_date,id ROWS UNBOUNDED PRECEDING) AS running\nFROM Orders;"
    },
    {
      "id": 50,
      "title": "Moving average",
      "category": "Window function questions",
      "hint": "Average current and previous two orders, not calendar days.",
      "sql": "SELECT id,AVG(amount) OVER(ORDER BY order_date,id\nROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS moving_avg\nFROM Orders;"
    },
    {
      "id": 51,
      "title": "Previous and next transaction",
      "category": "Window function questions",
      "hint": "LAG and LEAD within each customer.",
      "sql": "SELECT id,LAG(amount) OVER w AS prev,LEAD(amount) OVER w AS nxt\nFROM Transactions WINDOW w AS (\nPARTITION BY customer_id ORDER BY txn_date,id);"
    },
    {
      "id": 52,
      "title": "Compare current month with previous month",
      "category": "Window function questions",
      "hint": "LAG returns previous observed month; check calendar continuity if needed. SQLite solution uses equivalent syntax.",
      "sql": "WITH m AS (SELECT strftime('%Y-%m',order_date) mo,\nSUM(amount) total FROM Orders GROUP BY mo)\nSELECT mo,total,LAG(total) OVER(ORDER BY mo) AS prev FROM m;"
    },
    {
      "id": 53,
      "title": "Difference between consecutive salaries",
      "category": "Window function questions",
      "hint": "Order by salary and ID for deterministic ties.",
      "sql": "SELECT id,salary,salary-LAG(salary) OVER(ORDER BY salary,id) diff\nFROM Employee WHERE salary IS NOT NULL;"
    },
    {
      "id": 54,
      "title": "Latest record per customer",
      "category": "Window function questions",
      "hint": "ROW_NUMBER picks one latest order, breaking ties by ID.",
      "sql": "WITH r AS (SELECT o.*,ROW_NUMBER() OVER(\nPARTITION BY customer_id ORDER BY order_date DESC,id DESC) rn\nFROM Orders o) SELECT * FROM r WHERE rn=1;"
    },
    {
      "id": 55,
      "title": "First three orders per customer",
      "category": "Window function questions",
      "hint": "Rank by ascending order date.",
      "sql": "WITH r AS (SELECT o.*,ROW_NUMBER() OVER(\nPARTITION BY customer_id ORDER BY order_date,id) rn FROM Orders o)\nSELECT * FROM r WHERE rn<=3;"
    },
    {
      "id": 56,
      "title": "Cumulative salary by department",
      "category": "Window function questions",
      "hint": "Assume employee salary as the available departmental monetary measure; accumulate by hire date.",
      "sql": "SELECT id,dept_id,SUM(salary) OVER(PARTITION BY dept_id\nORDER BY hire_date,id ROWS UNBOUNDED PRECEDING) running_salary\nFROM Employee;"
    },
    {
      "id": 57,
      "title": "Median salary",
      "category": "Window function questions",
      "hint": "Average the middle one or two ordered non-null values. SQLite solution uses equivalent syntax.",
      "sql": "WITH r AS (SELECT salary,ROW_NUMBER() OVER(ORDER BY salary,id) rn,\nCOUNT(*) OVER() n FROM Employee WHERE salary IS NOT NULL)\nSELECT AVG(salary) FROM r WHERE rn IN (\n(n+1)/2,(n+2)/2);"
    },
    {
      "id": 58,
      "title": "Names starting with A",
      "category": "Strings and conditional queries",
      "hint": "LIKE prefix pattern; case sensitivity depends on collation.",
      "sql": "SELECT * FROM Employee WHERE name LIKE 'A%';"
    },
    {
      "id": 59,
      "title": "Names ending with a",
      "category": "Strings and conditional queries",
      "hint": "Use a suffix wildcard.",
      "sql": "SELECT * FROM Employee WHERE name LIKE '%a';"
    },
    {
      "id": 60,
      "title": "Names containing a substring",
      "category": "Strings and conditional queries",
      "hint": "Use wildcards on both sides.",
      "sql": "SELECT * FROM Employee WHERE name LIKE '%an%';"
    },
    {
      "id": 61,
      "title": "Employees with NULL values",
      "category": "Strings and conditional queries",
      "hint": "Test NULL explicitly.",
      "sql": "SELECT * FROM Employee WHERE salary IS NULL;"
    },
    {
      "id": 62,
      "title": "Replace NULL with default",
      "category": "Strings and conditional queries",
      "hint": "COALESCE changes displayed result, not stored data.",
      "sql": "SELECT name,COALESCE(salary,0) AS salary FROM Employee;"
    },
    {
      "id": 63,
      "title": "Categorize salaries",
      "category": "Strings and conditional queries",
      "hint": "CASE checks conditions in order; handle unknown separately.",
      "sql": "SELECT name,CASE WHEN salary IS NULL THEN 'Unknown'\nWHEN salary>=80000 THEN 'High' WHEN salary>=40000 THEN 'Mid'\nELSE 'Low' END AS band FROM Employee;"
    },
    {
      "id": 64,
      "title": "Conditional count",
      "category": "Strings and conditional queries",
      "hint": "COUNT ignores NULL returned by CASE when false.",
      "sql": "SELECT COUNT(CASE WHEN salary>=50000 THEN 1 END) AS high_paid\nFROM Employee;"
    },
    {
      "id": 65,
      "title": "Convert rows into columns",
      "category": "Strings and conditional queries",
      "hint": "Conditional aggregation creates a fixed pivot.",
      "sql": "SELECT customer_id,\nSUM(CASE WHEN status='Completed' THEN amount ELSE 0 END) completed,\nSUM(CASE WHEN status='Cancelled' THEN amount ELSE 0 END) cancelled\nFROM Orders GROUP BY customer_id;"
    },
    {
      "id": 66,
      "title": "Extract username from email",
      "category": "Strings and conditional queries",
      "hint": "SUBSTRING_INDEX returns text before first @. SQLite solution uses equivalent syntax.",
      "sql": "SELECT substr(email,1,instr(email,'@')-1) AS username FROM Employee;"
    },
    {
      "id": 67,
      "title": "Second occurrence of a character",
      "category": "Strings and conditional queries",
      "hint": "LOCATE with a starting position finds the second occurrence; 0 if absent. SQLite solution uses equivalent syntax.",
      "sql": "SELECT name, CASE WHEN instr(name,'a')>0 AND instr(substr(name,instr(name,'a')+1),'a')>0 THEN instr(name,'a')+instr(substr(name,instr(name,'a')+1),'a') ELSE 0 END AS pos FROM Employee;"
    },
    {
      "id": 68,
      "title": "Highest-selling product per category",
      "category": "Advanced scenario questions",
      "hint": "Aggregate quantities, then rank by category; include ties.",
      "sql": "WITH s AS (SELECT p.category_id,p.id,SUM(i.qty) qty FROM Product p\nJOIN OrderItems i ON i.product_id=p.id GROUP BY p.category_id,p.id),\nr AS (SELECT s.*,DENSE_RANK() OVER(PARTITION BY category_id\nORDER BY qty DESC) rk FROM s) SELECT * FROM r WHERE rk=1;"
    },
    {
      "id": 69,
      "title": "Customer with maximum spending",
      "category": "Advanced scenario questions",
      "hint": "Aggregate before sorting; return one deterministic winner.",
      "sql": "SELECT customer_id,SUM(amount) total FROM Orders\nGROUP BY customer_id ORDER BY total DESC,customer_id LIMIT 1;"
    },
    {
      "id": 70,
      "title": "Order cancellation rate",
      "category": "Advanced scenario questions",
      "hint": "Divide cancelled orders by all orders; NULL if no orders.",
      "sql": "SELECT 100.0*COUNT(CASE WHEN status='Cancelled' THEN 1 END)\n/NULLIF(COUNT(*),0) AS cancellation_pct FROM Orders;"
    },
    {
      "id": 71,
      "title": "Successful transaction percentage",
      "category": "Advanced scenario questions",
      "hint": "Conditional count divided by total count.",
      "sql": "SELECT 100.0*COUNT(CASE WHEN status='Success' THEN 1 END)\n/NULLIF(COUNT(*),0) AS success_pct FROM Transactions;"
    },
    {
      "id": 72,
      "title": "Consecutive days of activity",
      "category": "Advanced scenario questions",
      "hint": "Subtract row number from date to identify consecutive groups. SQLite solution uses equivalent syntax.",
      "sql": "WITH d AS (SELECT DISTINCT user_id,DATE(login_date) dt FROM Login),\nr AS (SELECT d.*,ROW_NUMBER() OVER(PARTITION BY user_id ORDER BY dt) rn\nFROM d) SELECT user_id,MIN(dt) start_day,MAX(dt) end_day,COUNT(*) n\nFROM r GROUP BY user_id,date(dt, '-' || rn || ' days') HAVING COUNT(*)>1;"
    },
    {
      "id": 73,
      "title": "Same salary within a department",
      "category": "Advanced scenario questions",
      "hint": "Group by department and salary together.",
      "sql": "SELECT dept_id,salary,COUNT(*) n FROM Employee\nWHERE salary IS NOT NULL GROUP BY dept_id,salary HAVING COUNT(*)>1;"
    },
    {
      "id": 74,
      "title": "Swap two column values",
      "category": "Advanced scenario questions",
      "hint": "MySQL single-table assignments are generally left-to-right; use a temporary snapshot to avoid overwrite. Assume T(id,a,b). SQLite solution uses equivalent syntax.",
      "sql": "UPDATE T SET a=b,b=a;"
    },
    {
      "id": 75,
      "title": "Update salaries by department",
      "category": "Advanced scenario questions",
      "hint": "Use CASE or a filtered update; preview affected rows first.",
      "sql": "UPDATE Employee SET salary=salary*1.10 WHERE dept_id=2;"
    },
    {
      "id": 76,
      "title": "Employee hierarchy",
      "category": "Advanced scenario questions",
      "hint": "Start at roots and recursively find reports; assumes no cycles.",
      "sql": "WITH RECURSIVE h AS (\nSELECT id,name,manager_id,0 AS depth FROM Employee WHERE manager_id IS NULL\nUNION ALL SELECT e.id,e.name,e.manager_id,h.depth+1\nFROM Employee e JOIN h ON e.manager_id=h.id) SELECT * FROM h;"
    },
    {
      "id": 77,
      "title": "Latest transaction without window functions",
      "category": "Advanced scenario questions",
      "hint": "Anti-join eliminates any row with a newer date or higher tie-break ID.",
      "sql": "SELECT t.* FROM Transactions t WHERE NOT EXISTS (\nSELECT 1 FROM Transactions x WHERE x.customer_id=t.customer_id\nAND (x.txn_date>t.txn_date OR\n(x.txn_date=t.txn_date AND x.id>t.id)));"
    },
    {
      "id": 78,
      "title": "Second-highest salary without LIMIT or OFFSET",
      "category": "Advanced scenario questions",
      "hint": "Nested MAX finds second distinct value.",
      "sql": "SELECT MAX(salary) FROM Employee WHERE salary <\n(SELECT MAX(salary) FROM Employee);"
    },
    {
      "id": 79,
      "title": "Second-highest salary without subquery",
      "category": "Advanced scenario questions",
      "hint": "Self join to find salaries with exactly one distinct greater salary.",
      "sql": "SELECT e.salary FROM Employee e JOIN Employee x ON x.salary>e.salary\nGROUP BY e.salary HAVING COUNT(DISTINCT x.salary)=1;"
    },
    {
      "id": 80,
      "title": "Overlapping date ranges",
      "category": "Advanced scenario questions",
      "hint": "For half-open intervals, each starts before the other ends.",
      "sql": "SELECT a.id,b.id FROM Booking a JOIN Booking b ON a.id<b.id\nAND a.start_date<b.end_date AND b.start_date<a.end_date;"
    },
    {
      "id": 81,
      "title": "Customer retention rate",
      "category": "Advanced scenario questions",
      "hint": "Example: percentage of January 2025 customers who also ordered in February.",
      "sql": "WITH jan AS (SELECT DISTINCT customer_id FROM Orders\nWHERE order_date>='2025-01-01' AND order_date<'2025-02-01'),\nfeb AS (SELECT DISTINCT customer_id FROM Orders\nWHERE order_date>='2025-02-01' AND order_date<'2025-03-01')\nSELECT 100.0*COUNT(f.customer_id)/NULLIF(COUNT(*),0) retention\nFROM jan j LEFT JOIN feb f ON j.customer_id=f.customer_id;"
    },
    {
      "id": 82,
      "title": "Longest consecutive login streak",
      "category": "Advanced scenario questions",
      "hint": "Build islands, count days, then take maximum per user. SQLite solution uses equivalent syntax.",
      "sql": "WITH d AS (SELECT DISTINCT user_id,DATE(login_date) dt FROM Login),\nr AS (SELECT d.*,ROW_NUMBER() OVER(PARTITION BY user_id ORDER BY dt) rn\nFROM d), s AS (SELECT user_id,COUNT(*) n FROM r\nGROUP BY user_id,date(dt, '-' || rn || ' days'))\nSELECT user_id,MAX(n) longest FROM s GROUP BY user_id;"
    }
  ],
  "seed": "CREATE TABLE Department(id INTEGER PRIMARY KEY,name TEXT);\nINSERT INTO Department VALUES(1,'Engineering'),(2,'Sales'),(3,'HR'),(4,'Finance');\nCREATE TABLE Employee(id INTEGER PRIMARY KEY,name TEXT,email TEXT,dept_id INTEGER,salary REAL,manager_id INTEGER,hire_date TEXT);\nCREATE TABLE Customer(id INTEGER PRIMARY KEY,name TEXT);\nINSERT INTO Customer VALUES(1,'Asha'),(2,'Ben'),(3,'Chitra'),(4,'Dev');\nCREATE TABLE Orders(id INTEGER PRIMARY KEY,customer_id INTEGER,order_date TEXT,amount REAL,status TEXT);\nINSERT INTO Orders VALUES(1,1,'2025-01-05',6000,'Completed'),(2,1,'2025-02-06',7000,'Completed'),(3,2,'2025-01-10',300,'Cancelled'),(4,2,'2025-03-11',800,'Completed'),(5,3,'2025-02-12',500,'Completed'),(6,1,'2025-02-20',100,'Cancelled');\nCREATE TABLE Product(id INTEGER PRIMARY KEY,name TEXT,category_id INTEGER);\nINSERT INTO Product VALUES(1,'Laptop',1),(2,'Mouse',1),(3,'Chair',2),(4,'Desk',2);\nCREATE TABLE OrderItems(order_id INTEGER,product_id INTEGER,qty INTEGER,unit_price REAL);\nINSERT INTO OrderItems VALUES(1,1,1,6000),(2,2,7,1000),(3,2,1,300),(4,3,2,400),(5,3,1,500),(6,2,1,100);\nCREATE TABLE Login(user_id INTEGER,login_date TEXT);\nINSERT INTO Login VALUES(1,'2025-01-01'),(1,'2025-01-02'),(1,'2025-01-02'),(1,'2025-01-03'),(1,'2025-01-05'),(2,'2025-01-02'),(2,'2025-01-03');\nCREATE TABLE Numbers(n INTEGER); INSERT INTO Numbers VALUES(1),(2),(4),(5),(7);\nCREATE TABLE Booking(id INTEGER PRIMARY KEY,start_date TEXT,end_date TEXT); INSERT INTO Booking VALUES(1,'2025-01-01','2025-01-05'),(2,'2025-01-03','2025-01-07'),(3,'2025-01-07','2025-01-10');\nCREATE TABLE Transactions(id INTEGER PRIMARY KEY,customer_id INTEGER,txn_date TEXT,amount REAL,status TEXT); INSERT INTO Transactions VALUES(1,1,'2025-01-01',100,'Success'),(2,1,'2025-01-02',200,'Failed'),(3,2,'2025-01-03',300,'Success');\nCREATE TABLE T(id INTEGER PRIMARY KEY,a TEXT,b TEXT); INSERT INTO T VALUES(1,'left','right');\nINSERT INTO Employee VALUES(1,'Asha','asha@example.com',1,90000,NULL,date('now','-12 days'));\nINSERT INTO Employee VALUES(2,'Ravi','shared@example.com',1,70000,1,date('now','-24 days'));\nINSERT INTO Employee VALUES(3,'Ananya','shared@example.com',1,70000,1,date('now','-36 days'));\nINSERT INTO Employee VALUES(4,'Kiran','kiran@example.com',1,95000,1,date('now','-48 days'));\nINSERT INTO Employee VALUES(5,'Meera','meera@example.com',1,45000,1,date('now','-60 days'));\nINSERT INTO Employee VALUES(6,'Arjun','arjun@example.com',1,40000,1,date('now','-72 days'));\nINSERT INTO Employee VALUES(7,'Sara','sara@example.com',2,80000,NULL,date('now','-84 days'));\nINSERT INTO Employee VALUES(8,'Dev','dev@example.com',2,50000,7,date('now','-96 days'));\nINSERT INTO Employee VALUES(9,'Nina','nina@example.com',2,50000,7,date('now','-108 days'));\nINSERT INTO Employee VALUES(10,'John','john@example.com',3,35000,NULL,date('now','-120 days'));\nINSERT INTO Employee VALUES(11,'Isha','isha@example.com',NULL,NULL,NULL,date('now','-132 days'));\n"
};
