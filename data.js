const DATA={
  "chapters": [
    {
      "id": 1,
      "title": "Database fundamentals and keys",
      "examples": [
        {
          "title": "See a foreign-key relationship",
          "explanation": "A LEFT JOIN keeps employees without a matching department. The aliases make the source of each column clear.",
          "sql": "SELECT e.id, e.name, d.name AS department\nFROM Employee AS e\nLEFT JOIN Department AS d ON d.id = e.dept_id\nORDER BY e.id;",
          "dialect": "SQLite · Playground"
        }
      ],
      "topics": [
        {
          "title": "What is a database",
          "label": "Definition",
          "definition": "A database is a deliberately organized collection of related facts that an application can retrieve and maintain over time. Its structure makes it possible to connect facts, ask questions about them and apply rules as the data changes.",
          "points": [
            {
              "term": "Purpose",
              "text": "Keep information organized so applications can retrieve the right facts and maintain relationships between them."
            },
            {
              "term": "Relational example",
              "text": "A college database can store students, courses and enrollments in separate related tables."
            }
          ],
          "example": "A college stores students, courses and enrollments so it can find every course taken by a particular student."
        },
        {
          "title": "What is DBMS",
          "label": "Definition",
          "definition": "A Database Management System (DBMS) is the software layer that creates, stores, queries and protects databases. It manages access to shared data, enforces supported rules, coordinates simultaneous operations and provides mechanisms for recovering from failures.",
          "points": [
            {
              "term": "Storage and retrieval",
              "text": "Provides operations to insert, query, update and delete data."
            },
            {
              "term": "Integrity and security",
              "text": "Enforces data rules and access permissions."
            },
            {
              "term": "Concurrency and recovery",
              "text": "Coordinates simultaneous work and supports recovery after failures."
            },
            {
              "term": "Examples",
              "text": "MySQL, PostgreSQL and SQLite are relational database management systems."
            }
          ]
        },
        {
          "title": "DBMS vs RDBMS",
          "label": "Definition",
          "definition": "A DBMS is the general category of software for managing databases; a Relational DBMS organizes data as tables connected through keys and relationships. Relational systems support operations on sets of rows and use constraints to preserve valid relationships.",
          "points": [
            {
              "text": "Not every DBMS is relational."
            }
          ],
          "example": "MySQL and SQLite are RDBMSs; the broader DBMS category also includes document and graph systems."
        },
        {
          "title": "File system vs DBMS",
          "label": "Definition",
          "definition": "A file system manages named files and directories, while a DBMS also understands database records, queries, constraints and transactions. With plain files, applications must implement much of the validation, concurrent-update handling and recovery behavior themselves.",
          "points": [
            {
              "text": "DBMS adds administrative overhead."
            }
          ],
          "example": "Two programs editing the same CSV need their own coordination; a database provides transaction and concurrency mechanisms for shared records."
        },
        {
          "title": "SQL vs NoSQL",
          "label": "Definition",
          "definition": "SQL-oriented relational databases represent related facts through tables and commonly use SQL to query them. NoSQL describes several other models, including documents, key-value pairs and graphs; model choice should follow relationships, access patterns and required guarantees rather than a claim that one category is always faster.",
          "points": [
            {
              "text": "NoSQL includes document, key-value, graph and wide-column models."
            },
            {
              "text": "Both can support transactions; choose based on access patterns and consistency needs."
            }
          ],
          "example": "An order system may benefit from relational constraints, while a graph model can suit repeated traversal of complex relationships."
        },
        {
          "title": "Schema vs instance",
          "label": "Definition",
          "definition": "A schema is the definition of a database's structure, including columns, types, keys and rules. A database instance is the actual collection of stored values at a particular moment; changing rows usually changes the instance without changing that definition.",
          "points": [
            {
              "term": "Schema",
              "text": "Table names, column types, keys and constraints define what data is allowed."
            },
            {
              "term": "Instance",
              "text": "The current rows can change through inserts, updates and deletes without changing the schema."
            }
          ],
          "example": "Employee(id, name, salary) describes a table schema. Its current employee records form part of the database instance."
        },
        {
          "title": "Tuple, attribute, domain, degree and cardinality",
          "label": "Definition",
          "definition": "These terms describe the structure and contents of a relation: tuples are rows, attributes are columns, and domains describe permitted values. Degree counts attributes, while relation cardinality counts rows, allowing structure and current data size to be discussed separately.",
          "points": [
            {
              "term": "Tuple",
              "text": "A single row representing one record, such as one employee."
            },
            {
              "term": "Attribute",
              "text": "A named column describing one property, such as salary."
            },
            {
              "term": "Domain",
              "text": "The set of valid values for an attribute, such as permitted status codes."
            },
            {
              "term": "Degree",
              "text": "The number of attributes (columns) in the relation."
            },
            {
              "term": "Cardinality",
              "text": "The number of tuples (rows) in the relation; relationship cardinality is a separate ER-modeling concept."
            }
          ],
          "example": "A table with 5 columns and 100 employee rows has degree 5 and cardinality 100."
        },
        {
          "title": "What is a super key",
          "label": "Definition",
          "definition": "A super key is a set of one or more attributes whose combined values uniquely identify each row in every valid state of a relation. It may include unnecessary attributes, so uniqueness alone does not mean that the identifying set is minimal.",
          "points": [
            {
              "text": "It may contain unnecessary attributes."
            }
          ],
          "example": "If student_id is unique, both {student_id} and {student_id, name} are super keys; the second contains an unnecessary name attribute."
        },
        {
          "title": "What is a candidate key",
          "label": "Definition",
          "definition": "A candidate key is a minimal super key: its attributes uniquely identify a row, and removing any attribute would lose that guarantee. A relation can have several candidate keys, each representing a different valid way to identify the same records.",
          "points": [
            {
              "text": "A table may have multiple candidate keys."
            }
          ],
          "example": "If student_id and registration_number are each required and unique, either can be a candidate key; neither needs the student's name."
        },
        {
          "title": "What is a primary key",
          "label": "Definition",
          "definition": "A primary key is the candidate key selected as the main identifier for the rows of a table. In relational design it is unique and non-NULL, and other tables can reference it; one primary-key constraint can contain several columns.",
          "points": [
            {
              "text": "It cannot contain NULL."
            },
            {
              "text": "A table has one primary key, possibly consisting of multiple columns."
            }
          ],
          "example": "Enrollment can use (student_id, course_id) as one composite primary key, preventing duplicate enrollment in the same course."
        },
        {
          "title": "What is an alternate key",
          "label": "Definition",
          "definition": "An alternate key is a candidate key that was not chosen as the primary key. It still represents a valid minimal identifier and should retain the required uniqueness and non-NULL rules rather than becoming an unchecked ordinary attribute.",
          "example": "If student_id is the primary key, a required unique registration_number can remain an alternate key."
        },
        {
          "title": "What is a foreign key",
          "label": "Definition",
          "definition": "A foreign key is a declared relationship that requires a referencing column or column combination to match an allowed key in a referenced table. It prevents dangling references; depending on its constraints, it can permit NULLs and repeated references to the same parent.",
          "points": [
            {
              "text": "It enforces referential integrity; duplicates and NULL may be allowed."
            }
          ],
          "example": "Many Employee rows can reference Department.id = 1, but a non-NULL reference to a nonexistent department is invalid when enforcement is enabled."
        },
        {
          "title": "What is a composite key",
          "label": "Definition",
          "definition": "A composite key identifies a row using a combination of two or more attributes rather than a single attribute. Individual components may repeat, but their complete combination must uniquely identify the row when the composite key is declared unique or primary.",
          "example": "Student 7 can take course 10 and course 11; course 10 can include many students, but Enrollment(7, 10) appears only once."
        },
        {
          "title": "Natural vs surrogate key",
          "label": "Definition",
          "definition": "A natural key uses a real-world business identifier, while a surrogate key is created solely to identify a stored row. Natural keys express business meaning; surrogate keys can provide stable references when that meaning changes, but business uniqueness still needs separate enforcement.",
          "points": [
            {
              "term": "Natural key",
              "text": "Has business meaning, such as a registration number, and must remain unique under the business rules."
            },
            {
              "term": "Surrogate key",
              "text": "Usually an integer or generated identifier with no business meaning; it simplifies references when business values change."
            }
          ],
          "note": "A surrogate primary key does not replace UNIQUE constraints on business identifiers."
        },
        {
          "title": "Primary key vs UNIQUE",
          "label": "Definition",
          "definition": "A primary key and a UNIQUE constraint both prevent duplicate identifying combinations, but the primary key designates the table's main row identity and requires non-NULL components in relational design. Several UNIQUE constraints can coexist, and their treatment of NULL depends on the database.",
          "points": [
            {
              "text": "Primary key is unique and NOT NULL; multiple UNIQUE constraints are possible and MySQL permits multiple NULLs in a UNIQUE column."
            }
          ],
          "example": "MySQL permits multiple NULLs in a nullable UNIQUE email column, while a primary-key value cannot be NULL."
        },
        {
          "title": "Candidate key vs super key",
          "label": "Definition",
          "definition": "Both candidate keys and super keys guarantee unique identification, but candidate keys additionally require minimality. To test minimality, remove one attribute at a time: if the remaining set is still guaranteed unique, the original set is only a nonminimal super key.",
          "example": "{student_id, name} is not a candidate key when student_id alone is sufficient."
        },
        {
          "title": "How do the different keys relate in a real table",
          "label": "Explanation",
          "definition": "Key names describe different roles, so the same attribute can satisfy several key categories at once. Start by identifying all minimal unique identifiers, choose one primary key, and distinguish the remaining identifiers from larger sets that merely happen to contain a key.",
          "points": [
            {
              "text": "If both identifiers are required and unique, each is a candidate key."
            },
            {
              "text": "Choose student_id as the primary key; registration_number becomes an alternate key."
            },
            {
              "text": "The pair (student_id, name) is a super key, but it is not minimal because student_id alone identifies the row."
            }
          ],
          "example": "Student.id can be a candidate, primary and surrogate key; a required registration_number can be a natural alternate key."
        },
        {
          "title": "How should you choose a primary key",
          "label": "Explanation",
          "definition": "Choose a primary key that identifies records reliably throughout their lifetime and is practical to reference from other tables. Evaluate uniqueness, stability, availability and size; a generated ID often helps, but it does not establish the uniqueness of business values.",
          "points": [
            {
              "text": "Names change and are not necessarily unique; email addresses can change too."
            },
            {
              "text": "A generated ID simplifies references, but business rules still need their own UNIQUE constraints."
            },
            {
              "text": "Adding an ID does not automatically prevent duplicate registrations."
            }
          ],
          "example": "A person can change an email address without changing a stable person_id used by orders and other records."
        },
        {
          "title": "How does a foreign key model a relationship",
          "label": "Explanation",
          "definition": "A foreign key models a relationship by storing a parent's identifying value in a dependent row. The relationship's multiplicity and optionality come from the surrounding constraints: repeated references support many children, UNIQUE limits repeats, and NOT NULL makes the reference mandatory.",
          "points": [
            {
              "text": "Many employees can share the same department, so the referencing column is normally not unique."
            },
            {
              "text": "A NULL department can represent an unassigned employee when allowed."
            },
            {
              "text": "A foreign key prevents a non-NULL reference to a department that does not exist."
            }
          ],
          "example": "Employee.dept_id connects each assigned employee to a Department row without copying the department's name into the employee record."
        },
        {
          "title": "What is the difference between schema design and current sample data",
          "label": "Definition",
          "definition": "Schema design records rules that must hold for every permitted future dataset, whereas sample data shows only one current state. A column is not a key merely because its current values are different; the business must guarantee that its values remain unique.",
          "points": [
            {
              "text": "Three employees may happen to have different names; that does not make name a candidate key unless the business guarantees uniqueness."
            }
          ],
          "example": "Five employees with different names do not justify making name a key, because a future employee can share an existing name."
        }
      ]
    },
    {
      "id": 2,
      "title": "Constraints and ER modeling",
      "examples": [
        {
          "title": "Find optional relationships",
          "explanation": "A NULL department is different from an invalid non-NULL reference. This query finds employees who are unassigned in the sample data.",
          "sql": "SELECT id, name, dept_id\nFROM Employee\nWHERE dept_id IS NULL;",
          "dialect": "SQLite · Playground"
        }
      ],
      "topics": [
        {
          "title": "What are constraints",
          "label": "Definition",
          "definition": "Constraints are rules attached to a database schema that the database checks when relevant data is inserted, changed or removed. They place essential validation near the stored data, helping preserve valid records even when several applications write to the same tables.",
          "points": [
            {
              "term": "NOT NULL",
              "text": "Requires a column to contain a value."
            },
            {
              "term": "UNIQUE",
              "text": "Prevents duplicate non-NULL values or duplicate key combinations; NULL handling depends on the database."
            },
            {
              "term": "PRIMARY KEY",
              "text": "Identifies each row uniquely. In relational design, every component must be non-NULL."
            },
            {
              "term": "FOREIGN KEY",
              "text": "Requires a reference to match an allowed key in the referenced table, unless a permitted NULL is used."
            },
            {
              "term": "CHECK",
              "text": "Tests a condition such as salary >= 0; add NOT NULL separately when missing values must be rejected."
            },
            {
              "term": "DEFAULT",
              "text": "Supplies a value when the column is omitted; it does not by itself restrict values that are explicitly supplied."
            }
          ]
        },
        {
          "title": "Entity, referential and domain integrity",
          "label": "Definition",
          "definition": "Data integrity means that stored facts obey the rules required to make them meaningful and trustworthy. Entity integrity concerns row identity, referential integrity concerns valid relationships, and domain integrity concerns the allowed values of individual attributes; these rules address different sources of invalid data.",
          "points": [
            {
              "term": "Entity integrity",
              "text": "Every row has a valid, unique identity through its primary key."
            },
            {
              "term": "Referential integrity",
              "text": "A non-NULL foreign key points to an existing referenced row."
            },
            {
              "term": "Domain integrity",
              "text": "Values conform to permitted types, ranges and rules, such as a nonnegative salary."
            }
          ]
        },
        {
          "title": "What is CASCADE",
          "label": "Definition",
          "definition": "A cascading action instructs the database to propagate a referenced-row update or deletion to dependent rows automatically. It belongs to a foreign-key relationship and must reflect the intended ownership of those rows; other actions can instead reject the change or clear the reference.",
          "points": [
            {
              "term": "ON DELETE CASCADE",
              "text": "Deletes dependent rows when their parent is deleted."
            },
            {
              "term": "ON UPDATE CASCADE",
              "text": "Updates dependent foreign-key values when the referenced key changes."
            },
            {
              "term": "SET NULL",
              "text": "Clears a reference instead of removing the dependent row; the column must permit NULL."
            },
            {
              "term": "RESTRICT",
              "text": "Rejects a parent change when dependent references would be left invalid."
            }
          ],
          "note": "A cascade can affect many rows across several tables. Choose the action according to ownership and retention rules."
        },
        {
          "title": "What is an ER model",
          "label": "Definition",
          "definition": "An Entity-Relationship (ER) model is a conceptual description of the things a system stores information about and the relationships between them. It captures entities, attributes, identifiers, cardinality and participation before those ideas are translated into tables and constraints.",
          "example": "A college model connects Student and Course through Enrollment, with grade belonging to the enrollment relationship."
        },
        {
          "title": "Entity vs attribute",
          "label": "Definition",
          "definition": "An entity is a distinguishable real-world or conceptual object represented in a data model; an attribute is a property used to describe it. An entity type describes a category, while an entity instance is one particular member of that category.",
          "points": [
            {
              "text": "An attribute describes it, such as name or age."
            }
          ],
          "example": "Student is an entity type, the student with ID 7 is an instance, and name and birth_date are attributes."
        },
        {
          "title": "Strong vs weak entity",
          "label": "Definition",
          "definition": "A strong entity has an identifier that distinguishes it independently of another entity, while a weak entity is identified through an owner plus a partial identifier. Existence dependence and the identifying relationship matter; simply having a foreign key does not make an entity weak.",
          "points": [
            {
              "text": "A weak entity depends on an owner entity and typically uses the owner's key plus a partial key."
            }
          ],
          "example": "An order line numbered 1 is identified by (order_id, line_number), because line_number alone is not unique across orders."
        },
        {
          "title": "Types of attributes",
          "label": "Definition",
          "definition": "An attribute describes one aspect of an entity, and its modeling category explains how its values are represented or obtained. Distinguishing simple, composite, multivalued, stored and derived attributes helps decide which facts belong in columns, separate tables or calculated expressions.",
          "points": [
            {
              "term": "Simple",
              "text": "Cannot be divided into meaningful smaller components in the model, such as a status code."
            },
            {
              "term": "Composite",
              "text": "Contains meaningful components, such as an address containing city and postal code."
            },
            {
              "term": "Single-valued",
              "text": "Has one value per entity, such as a birth date."
            },
            {
              "term": "Multivalued",
              "text": "Can have several values per entity, such as phone numbers; usually mapped to a separate table."
            },
            {
              "term": "Stored",
              "text": "Kept directly, such as birth_date."
            },
            {
              "term": "Derived",
              "text": "Calculated from other values, such as age from birth_date and the current date."
            }
          ]
        },
        {
          "title": "Relationship cardinality",
          "label": "Definition",
          "definition": "Relationship cardinality specifies the allowed number of associated entity instances on each side of a relationship. It describes maximum multiplicity, such as one-to-many, while minimum participation determines whether having a related instance is optional or mandatory.",
          "points": [
            {
              "term": "One-to-one (1:1)",
              "text": "Each row relates to at most one row on the other side; commonly enforced with a UNIQUE foreign key."
            },
            {
              "term": "One-to-many (1:N)",
              "text": "One department can have many employees; the foreign key goes in Employee."
            },
            {
              "term": "Many-to-many (M:N)",
              "text": "Students can take many courses and courses can have many students; use an Enrollment junction table."
            }
          ]
        },
        {
          "title": "Participation constraints",
          "label": "Definition",
          "definition": "Participation constraints specify the minimum involvement an entity must have in a relationship. Total participation requires every instance to participate, while partial participation allows instances without a related partner; these requirements guide nullability and other enforcement choices.",
          "points": [
            {
              "term": "Total participation",
              "text": "Every entity instance must participate; for example, every order must belong to a customer."
            },
            {
              "term": "Partial participation",
              "text": "Participation is optional; for example, an employee may not yet be assigned to a department."
            }
          ],
          "example": "Every order may require a customer, while a newly registered customer can exist before placing any order."
        },
        {
          "title": "How to map ER to tables",
          "label": "Explanation",
          "definition": "Mapping an ER model to tables means choosing relational structures that preserve the model's identities, relationships and business rules. Entity tables, foreign keys, junction tables, uniqueness and nullability must work together; drawing the relationship alone does not enforce it.",
          "steps": [
            "Create a table for each entity and choose its primary key.",
            "For a one-to-many relationship, place the parent key as a foreign key on the many side.",
            "For a many-to-many relationship, create a junction table with foreign keys to both entities.",
            "For a one-to-one relationship, use a UNIQUE foreign key where appropriate.",
            "Use NOT NULL and other constraints to express mandatory participation and valid values."
          ]
        },
        {
          "title": "Example: table constraints",
          "label": "Definition",
          "definition": "This table definition combines several independent rules for employee records: identity, required names, unique emails, salary validation and department references. Each constraint checks a particular property; the optional department and nullable salary are intentional consequences of omitting NOT NULL from those columns.",
          "sql": "CREATE TABLE Employee (\nid INT PRIMARY KEY,\nname VARCHAR(100) NOT NULL,\nemail VARCHAR(150) UNIQUE,\ndept_id INT,\nsalary DECIMAL(12,2) CHECK (salary >= 0),\nFOREIGN KEY (dept_id) REFERENCES Department(id)\n);\n",
          "example": "CHECK (salary >= 0) rejects a negative salary but does not by itself require a salary to be supplied."
        },
        {
          "title": "How do constraints work together",
          "label": "Explanation",
          "definition": "Constraints complement one another rather than replacing one another: a valid range does not necessarily require a value, and uniqueness does not necessarily prohibit NULL. Describe the complete business requirement first, then combine the constraints needed to enforce all parts of it.",
          "points": [
            {
              "text": "A CHECK such as salary >= 0 does not itself reject NULL because an unknown check result is generally accepted."
            },
            {
              "text": "Use salary NOT NULL together with CHECK when salary must always be present and nonnegative."
            }
          ],
          "example": "A required nonnegative salary needs both NOT NULL and CHECK (salary >= 0)."
        },
        {
          "title": "Where does the foreign key go in a one-to-many relationship",
          "label": "Explanation",
          "definition": "In a one-to-many relationship, store the parent's key in each child row so every child can reference its parent independently. Repeating the parent key across children is expected; placing a list of child identifiers in the parent makes ordinary relational validation and querying harder.",
          "points": [
            {
              "text": "Storing a comma-separated list of employee IDs inside Department makes joins, constraints and updates harder."
            },
            {
              "text": "A foreign key plus NOT NULL makes each employee's department mandatory."
            }
          ],
          "example": "Department 3 can have many Employee rows whose dept_id is 3; Employee.dept_id should not be UNIQUE for that relationship."
        },
        {
          "title": "How do you implement a many-to-many relationship",
          "label": "Explanation",
          "definition": "A many-to-many relationship needs a junction table because neither side can store a single foreign key that captures every association. Each junction row identifies one pair, and a unique pair constraint prevents accidental duplicate associations while allowing many pairs on both sides.",
          "points": [
            {
              "text": "A composite primary key on both columns prevents enrolling the same student in the same course twice."
            },
            {
              "text": "Extra relationship attributes, such as enrollment_date or grade, belong in Enrollment."
            }
          ],
          "example": "Enrollment(student_id, course_id, grade) stores one student's participation and grade in one course."
        },
        {
          "title": "When is cascading deletion appropriate",
          "label": "Explanation",
          "definition": "Cascading deletion is appropriate when dependent records are owned by a parent and should cease to exist when that parent is removed. It is less appropriate when records have independent historical or retention value; inspect the full dependency chain before choosing automatic deletion.",
          "points": [
            {
              "text": "RESTRICT is often safer when deleting a parent should require an explicit business decision."
            },
            {
              "text": "Draw the dependency chain before adding cascades: deleting one parent can remove many descendant rows."
            }
          ],
          "example": "Temporary cart items can disappear with their cart, while invoices may need retention even if a customer account is closed."
        }
      ]
    },
    {
      "id": 3,
      "title": "Normalization",
      "examples": [
        {
          "title": "Reassemble separated facts",
          "explanation": "Employee stores the department reference while Department stores its name. Joining them retrieves both facts without repeating the department name in every stored employee row.",
          "sql": "SELECT e.name AS employee, d.name AS department\nFROM Employee AS e\nJOIN Department AS d ON e.dept_id = d.id\nORDER BY d.name, e.id;",
          "dialect": "SQLite · Playground"
        }
      ],
      "topics": [
        {
          "title": "What is normalization",
          "label": "Definition",
          "definition": "Normalization is a method of organizing relational data using keys and dependencies so that independent facts are stored in appropriate relations. Its purpose is to reduce avoidable repetition and maintenance anomalies while preserving the ability to reconstruct the original information through valid joins.",
          "example": "Store a department's name once in Department rather than repeating it in every employee record."
        },
        {
          "title": "What are anomalies",
          "label": "Definition",
          "definition": "An anomaly is a situation in which a table's organization makes inserting, updating or deleting one fact depend on unrelated facts. Repeated storage can create contradictions or accidental information loss, which normalization addresses by separating facts according to their dependencies.",
          "points": [
            {
              "term": "Insertion anomaly",
              "text": "A new fact cannot be stored without an unrelated fact.",
              "example": "A department cannot be added until an employee exists."
            },
            {
              "term": "Update anomaly",
              "text": "The same fact appears in many rows and can become inconsistent.",
              "example": "Renaming a department requires updating every employee row containing its name."
            },
            {
              "term": "Deletion anomaly",
              "text": "Deleting one fact unintentionally removes another.",
              "example": "Removing the last employee also removes the only stored record of the department."
            }
          ]
        },
        {
          "title": "Functional dependency",
          "label": "Definition",
          "definition": "A functional dependency X -> Y means that every permitted pair of rows with the same X values must also have the same Y values. X determines Y under the business rules; the dependency does not require Y to identify X or describe a calculation.",
          "points": [
            {
              "text": "Example: employee_id determines employee_name."
            }
          ],
          "example": "employee_id -> employee_name means one employee ID has one name in the model, but several employees can share that name."
        },
        {
          "title": "Partial dependency",
          "label": "Definition",
          "definition": "A partial dependency occurs when a non-prime attribute depends on only part of a composite candidate key. Because that fact belongs to a smaller determinant than the full key, it is repeated across several combinations and violates Second Normal Form.",
          "example": "In Enrollment(student_id, course_id, student_name), student_name depends on student_id rather than the entire enrollment key."
        },
        {
          "title": "Transitive dependency",
          "label": "Definition",
          "definition": "A transitive dependency expresses determination through an intermediate attribute: X determines Y and Y determines Z, so X also determines Z. In common normalization problems, storing a non-key fact reached through another non-key fact creates redundancy that should be examined for 3NF.",
          "example": "employee_id determines dept_id, and dept_id determines dept_name; storing dept_name in every employee repeats a department fact."
        },
        {
          "title": "1NF",
          "label": "Definition",
          "definition": "First Normal Form (1NF) requires attributes to contain single values from their domains rather than repeating groups of the same kind of fact. What counts as a value depends on the chosen domain, but lists of independently meaningful phone numbers usually need separate rows.",
          "points": [
            {
              "term": "Problem",
              "text": "A phone_numbers column containing a comma-separated list makes individual numbers difficult to constrain and query."
            },
            {
              "term": "Solution",
              "text": "Store each number in a separate StudentPhone(student_id, phone_number) row."
            }
          ],
          "example": "StudentPhone(student_id, phone_number) can store several numbers without phone1, phone2 and phone3 columns."
        },
        {
          "title": "2NF",
          "label": "Definition",
          "definition": "Second Normal Form (2NF) requires 1NF and no partial dependency of a non-prime attribute on any candidate key. Non-prime attributes must depend on the full identifying combination, so facts about only one component of a composite key should be stored separately.",
          "points": [
            {
              "term": "Non-prime attribute",
              "text": "An attribute that is not part of any candidate key."
            },
            {
              "term": "Partial dependency",
              "text": "A non-prime attribute depends on only a proper subset of a composite candidate key."
            },
            {
              "term": "Solution",
              "text": "Move student_name out of Enrollment(student_id, course_id, student_name) into Student, because student_id alone determines the name."
            }
          ]
        },
        {
          "title": "3NF",
          "label": "Definition",
          "definition": "Third Normal Form (3NF) requires that every nontrivial dependency X -> A have X as a super key or A as a prime attribute. In typical business tables this removes misplaced non-key facts determined through another non-key fact, while retaining the precise prime-attribute exception.",
          "points": [
            {
              "term": "Practical interpretation",
              "text": "In common designs, remove non-key facts that depend on other non-key facts rather than directly on a candidate key."
            },
            {
              "term": "Example dependency",
              "text": "employee_id -> dept_id -> dept_name repeats department names across employees."
            },
            {
              "term": "Solution",
              "text": "Store dept_name in Department(dept_id, dept_name) and reference that department from Employee."
            }
          ],
          "note": "A generated single-column primary key alone does not prove a table is in 3NF."
        },
        {
          "title": "BCNF",
          "label": "Definition",
          "definition": "Boyce-Codd Normal Form (BCNF) requires every determinant of a nontrivial functional dependency to be a super key. It strengthens 3NF by removing the exception for prime dependent attributes, but a BCNF decomposition may sacrifice dependency preservation even when it is lossless.",
          "points": [
            {
              "text": "Stronger than 3NF."
            }
          ],
          "example": "A dependency instructor -> course violates BCNF if an instructor is not a super key of the relation containing that dependency."
        },
        {
          "title": "4NF",
          "label": "Definition",
          "definition": "Fourth Normal Form (4NF) requires every determinant of a nontrivial multivalued dependency to be a super key. It separates independent sets of facts that otherwise force every combination to be stored, avoiding redundancy that functional-dependency normalization alone does not remove.",
          "points": [
            {
              "text": "Separates independent multivalued facts, such as hobbies and languages."
            }
          ],
          "example": "If a person's hobbies and languages are independent, use PersonHobby and PersonLanguage rather than storing every hobby-language pair."
        },
        {
          "title": "5NF",
          "label": "Definition",
          "definition": "Fifth Normal Form (5NF) requires every nontrivial join dependency to follow from the relation's candidate keys. It addresses cases where a relation can be decomposed into several smaller projections and reconstructed without loss because of specific multiway business relationships.",
          "example": "Splitting supplier-part-project facts into pairwise relations is valid only when the business rules guarantee their join recreates exactly the permitted triples."
        },
        {
          "title": "Lossless decomposition",
          "label": "Definition",
          "definition": "A decomposition is lossless when joining the decomposed relations always recreates exactly the original relation under the stated dependencies. It must neither lose facts nor invent spurious combinations; dependency preservation is a separate property concerning whether rules remain enforceable without joining the tables.",
          "points": [
            {
              "text": "Dependency preservation means constraints can be enforced without joining relations."
            }
          ],
          "example": "A binary split on a shared attribute is lossless under functional dependencies when that shared attribute determines one of the split relations."
        },
        {
          "title": "Normalization vs denormalization",
          "label": "Definition",
          "definition": "Normalization separates facts to reduce redundancy and inconsistent updates; denormalization deliberately repeats or precomputes facts to serve a measured workload. Denormalization trades easier reads for extra maintenance, so it needs an authoritative source, synchronization rules and a plan for rebuilding derived data.",
          "points": [
            {
              "text": "Denormalization intentionally duplicates or precomputes data to speed reads, at the cost of extra storage and update complexity."
            }
          ],
          "example": "A daily revenue summary speeds repeated reports, but must be refreshed when source orders change."
        },
        {
          "title": "Worked normalization example",
          "label": "Definition",
          "definition": "The enrollment example mixes facts about students, courses, instructors and the enrollment relationship in one table. Normalizing it means identifying which key determines each fact and separating those facts, rather than mechanically adding IDs or splitting columns without understanding their meaning.",
          "points": [
            {
              "text": "Split student and course attributes to achieve 2NF; move instructor_name to Instructor to remove the transitive dependency for 3NF."
            },
            {
              "text": "Final tables: Student, Course, Instructor, Enrollment."
            }
          ],
          "example": "student_id determines student_name; course_id determines course_name and, under the stated assumption, instructor_id."
        },
        {
          "title": "How do you normalize a table step by step",
          "label": "Explanation",
          "definition": "Normalize a table by reasoning from its row meaning, candidate keys and business dependencies, then decomposing the misplaced facts in stages. Each stage should improve the relevant normal-form property while preserving information and checking whether the original constraints can still be enforced.",
          "steps": [
            "State what one row represents and identify all candidate keys.",
            "List functional dependencies using business rules, not accidental patterns in sample data.",
            "Remove repeating groups and multivalued cells to achieve 1NF.",
            "Remove partial dependencies of non-prime attributes to achieve 2NF.",
            "Check dependencies against 3NF and move independent facts into their own tables.",
            "Verify that joins reconstruct the original facts without spurious rows and check dependency preservation."
          ]
        },
        {
          "title": "What does the enrollment example look like after decomposition",
          "label": "Definition",
          "definition": "After decomposition, Student, Instructor and Course each hold facts about their own identifiers, while Enrollment holds the association between a student and a course. This design is valid only under the assumptions used to derive it, including how courses and instructors are related.",
          "points": [
            {
              "text": "This assumes each course has one instructor."
            },
            {
              "text": "If instructors vary by term or section, model CourseOffering separately instead of forcing that assumption into Course."
            }
          ],
          "example": "If the same course has different instructors by term, introduce CourseOffering rather than storing one timeless instructor_id in Course."
        },
        {
          "title": "Why is a single-column primary key not proof of 3NF",
          "label": "Explanation",
          "definition": "A single-column primary key does not prove 3NF because non-key attributes can still determine other non-key attributes. Normal forms concern all relevant candidate keys and dependencies, not just the shape of the chosen primary key, so a generated ID cannot remove redundant business facts.",
          "points": [
            {
              "text": "Employee(id, dept_id, dept_name) repeats the department name for each employee."
            },
            {
              "text": "Move dept_name into Department even if Employee.id is a generated primary key."
            }
          ],
          "example": "Employee(id, dept_id, dept_name) still repeats dept_name even when id is a unique generated integer."
        },
        {
          "title": "When should you denormalize",
          "label": "Explanation",
          "definition": "Consider denormalization only after a correct model and measurements reveal a read pattern that benefits from duplicated or summarized data. Document the permitted staleness, update mechanism and recovery procedure, because faster reads can otherwise come at the cost of silently inconsistent results.",
          "points": [
            {
              "text": "A maintained daily-sales summary can avoid repeatedly scanning millions of orders, but it needs a refresh strategy and a clear freshness expectation."
            },
            {
              "text": "Document which source is authoritative and how derived data is rebuilt."
            }
          ],
          "example": "Maintain a sales summary for reporting while treating the detailed orders as the authoritative source."
        }
      ]
    },
    {
      "id": 4,
      "title": "Transactions and concurrency",
      "examples": [
        {
          "title": "Try a savepoint without keeping changes",
          "explanation": "Run the whole block in Playground. The first result shows the temporary raise; the second shows the original salary after partial rollback. COMMIT then closes the transaction. Reset database if you interrupt the experiment.",
          "sql": "BEGIN TRANSACTION;\nSAVEPOINT before_raise;\nUPDATE Employee SET salary = salary + 1000 WHERE id = 1;\nSELECT id, salary FROM Employee WHERE id = 1;\nROLLBACK TO before_raise;\nRELEASE before_raise;\nSELECT id, salary FROM Employee WHERE id = 1;\nCOMMIT;",
          "dialect": "SQLite · Playground"
        }
      ],
      "topics": [
        {
          "title": "What is a transaction",
          "label": "Definition",
          "definition": "A transaction groups related database operations into one logical unit that is either committed or rolled back. The transaction boundary lets an application express which changes must succeed together, while constraints, isolation and correct application logic determine whether the complete operation is valid.",
          "points": [
            {
              "term": "Boundary",
              "text": "Begin a transaction before the related operations and finish with COMMIT or ROLLBACK."
            },
            {
              "term": "Purpose",
              "text": "Keep a multi-step operation from leaving the database in a partially completed state."
            }
          ],
          "example": "A bank transfer debits one account and credits another. Both changes belong to the same transaction."
        },
        {
          "title": "What are ACID properties",
          "label": "Definition",
          "definition": "ACID names four distinct transaction guarantees: Atomicity, Consistency, Isolation and Durability. Together they describe how a database handles partial failures, valid states, concurrent operations and persistence; they do not replace correct business logic or mean that every isolation level behaves like serial execution.",
          "points": [
            {
              "term": "Atomicity",
              "text": "All or nothing: every operation in the transaction succeeds as one unit, or its uncommitted changes are undone. A partial transaction must not become the final committed result.",
              "example": "If a transfer debits account A but cannot credit account B, rolling back restores A so the money is not lost."
            },
            {
              "term": "Consistency",
              "text": "A valid state to another valid state: a transaction must preserve declared constraints and correctly implemented business rules. The database enforces its constraints; application logic must implement rules that are not declared.",
              "example": "A correctly implemented transfer preserves the combined balance of the two accounts. A CHECK constraint can separately reject a negative balance."
            },
            {
              "term": "Isolation",
              "text": "Controlled separation of concurrent work: transactions interact according to the selected isolation level. Serializable isolation provides an outcome equivalent to some serial order; weaker levels allow some anomalies.",
              "example": "Two customers trying to buy the last item require an appropriate atomic update or locking strategy so both do not successfully claim it."
            },
            {
              "term": "Durability",
              "text": "Committed means persistent: once a commit is acknowledged, its changes are expected to survive a crash under the database's configured durability guarantees, typically through persistent logging.",
              "example": "After a transfer commits, restarting the database should preserve the new balances rather than return to the old ones."
            }
          ],
          "note": "Atomicity concerns partial work, consistency concerns valid rules, isolation concerns concurrent work, and durability concerns committed work. They solve different problems."
        },
        {
          "title": "COMMIT vs ROLLBACK vs SAVEPOINT",
          "label": "Definition",
          "definition": "Transaction-control statements define which changes belong together and when those changes become final. COMMIT retains a transaction, ROLLBACK undoes uncommitted work, and SAVEPOINT supports partial rollback within the current transaction; none is a general undo operation for already committed external actions.",
          "points": [
            {
              "term": "COMMIT",
              "text": "Completes the transaction and retains its changes."
            },
            {
              "term": "ROLLBACK",
              "text": "Cancels the transaction and undoes its uncommitted transactional changes."
            },
            {
              "term": "SAVEPOINT",
              "text": "Marks an intermediate point so a later rollback can undo only the work after that point."
            },
            {
              "term": "Autocommit",
              "text": "When enabled, a statement outside an explicit transaction normally forms its own transaction."
            }
          ],
          "note": "A rollback cannot undo an already committed transaction or an external side effect such as a sent email."
        },
        {
          "title": "Transaction states",
          "label": "Definition",
          "definition": "Transaction states describe the lifecycle of a unit of work, from executing statements to completing commit or being rolled back after failure. Distinguishing partially committed from committed matters because finishing the last statement does not itself mean that commit processing has completed.",
          "points": [
            {
              "term": "Active",
              "text": "The transaction is executing its operations."
            },
            {
              "term": "Partially committed",
              "text": "Its final operation has completed, but commit processing is not yet complete."
            },
            {
              "term": "Committed",
              "text": "Commit has completed successfully."
            },
            {
              "term": "Failed",
              "text": "The transaction cannot continue because of an error or conflict."
            },
            {
              "term": "Aborted",
              "text": "Its changes have been rolled back; it may be restarted or terminated."
            }
          ]
        },
        {
          "title": "Serial vs concurrent schedules",
          "label": "Definition",
          "definition": "A serial schedule completes one transaction before starting another; a concurrent schedule interleaves their operations. Concurrency improves resource use and throughput, but a correct interleaving must satisfy the required isolation guarantees; serializability means its effect matches some permitted serial order.",
          "points": [
            {
              "text": "Concurrent interleaves operations."
            },
            {
              "text": "Serializable schedules produce an outcome equivalent to some serial schedule."
            }
          ],
          "example": "Reading one account while another transaction updates it is interleaving, even when only one statement runs at a time on the processor."
        },
        {
          "title": "Conflict vs view serializability",
          "label": "Definition",
          "definition": "Conflict serializability checks whether a schedule can be transformed into a serial one by swapping nonconflicting operations. View serializability instead preserves which writes each read observes and the final writers; it permits more schedules, including some involving blind writes that fail the conflict test.",
          "points": [
            {
              "text": "View serializability preserves reads-from and final writes and is more general."
            }
          ],
          "example": "For conflict serializability, create an edge for each cross-transaction conflict ordered in the schedule; a cycle means the schedule is not conflict-serializable."
        },
        {
          "title": "Dirty read",
          "label": "Definition",
          "definition": "A dirty read occurs when one transaction observes changes made by another transaction before those changes commit. If the writer later rolls back, the reader has acted on a value that never became part of the committed database state.",
          "example": "Transaction A changes a balance from 100 to 50; B reads 50; A rolls back, so B used an uncommitted value."
        },
        {
          "title": "Non-repeatable read",
          "label": "Definition",
          "definition": "A non-repeatable read occurs when a transaction reads the same row twice and sees a different committed value, or finds the row deleted, because another transaction committed a change between the reads. It concerns the stability of an already-read record within one transaction.",
          "example": "A report reads salary 50000, another transaction raises it and commits, and the report later reads 55000 for the same employee."
        },
        {
          "title": "Phantom read",
          "label": "Definition",
          "definition": "A phantom read occurs when repeating a query within a transaction returns a different set of matching rows because another transaction committed qualifying changes. It concerns a predicate-defined set, rather than only a changed value in a particular previously read row.",
          "example": "A transaction counts salaries above 70000; a concurrent committed insert creates a new matching employee, changing the repeated count."
        },
        {
          "title": "Lost update",
          "label": "Definition",
          "definition": "A lost update occurs when concurrent operations derive changes from an old value and a later write replaces an earlier change rather than incorporating it. It commonly arises from a read-modify-write sequence without an appropriate atomic expression, lock or version check.",
          "example": "Two sessions read stock 10 and each writes 9 after selling an item; the correct final stock should be 8."
        },
        {
          "title": "Isolation levels",
          "label": "Definition",
          "definition": "An isolation level specifies the guarantees governing what concurrent transactions can observe and how conflicting operations are handled. Stronger levels prevent more anomalies but can introduce blocking or retries; exact snapshot, locking and phantom behavior depends on the database implementation.",
          "points": [
            {
              "term": "Read Uncommitted",
              "text": "May allow dirty reads: seeing another transaction's changes before they commit."
            },
            {
              "term": "Read Committed",
              "text": "Prevents dirty reads, but repeated queries can observe newly committed changes."
            },
            {
              "term": "Repeatable Read",
              "text": "Prevents non-repeatable row reads; phantom behavior and locking depend on the database implementation."
            },
            {
              "term": "Serializable",
              "text": "Provides an outcome equivalent to a serial execution and prevents the standard dirty, non-repeatable and phantom read anomalies."
            }
          ],
          "note": "MVCC snapshots and locking reads can behave differently. Specify the database and isolation level when explaining concurrency."
        },
        {
          "title": "Shared vs exclusive locks",
          "label": "Definition",
          "definition": "A shared lock permits compatible readers of a resource, while an exclusive lock reserves it against conflicting operations that require locks. Lock compatibility is separate from snapshot visibility: an MVCC reader may read an earlier committed version even while a writer holds an exclusive lock.",
          "points": [
            {
              "text": "MVCC snapshot reads may still proceed."
            }
          ],
          "example": "Two locking readers may share a row lock, but an updating transaction generally needs stronger access that conflicts with another updater."
        },
        {
          "title": "Deadlock",
          "label": "Definition",
          "definition": "A deadlock is a cyclic dependency in which each transaction waits for a resource held by another transaction in the cycle. None can make progress without intervention, so the database commonly aborts a victim and the application must handle a possible retry.",
          "points": [
            {
              "term": "Example",
              "text": "Transaction A holds row 1 and waits for row 2; transaction B holds row 2 and waits for row 1."
            },
            {
              "term": "Resolution",
              "text": "The database typically aborts a victim transaction so the other can proceed; the application may need to retry."
            },
            {
              "term": "Prevention",
              "text": "Acquire resources in a consistent order, keep transactions short and use bounded retries for transient conflicts."
            }
          ]
        },
        {
          "title": "Optimistic vs pessimistic locking",
          "label": "Definition",
          "definition": "Optimistic and pessimistic locking are strategies for coordinating competing updates. Optimistic control detects conflicts using a condition such as a version during the write, while pessimistic control reserves the required resource earlier; the right choice depends on contention and the cost of retrying work.",
          "points": [
            {
              "term": "Optimistic locking",
              "text": "Allow work to proceed, then check a version or other condition during the update. Retry or resolve the conflict if the expected version no longer matches."
            },
            {
              "term": "Pessimistic locking",
              "text": "Acquire a lock before making changes so conflicting work waits or fails. SELECT FOR UPDATE is a common supporting-database example; SQLite does not implement this syntax."
            }
          ]
        },
        {
          "title": "Two-phase locking (2PL)",
          "label": "Definition",
          "definition": "Two-phase locking is a concurrency protocol with a growing phase, when locks may be acquired, followed by a shrinking phase, when locks are released and no new locks may be acquired. It ensures conflict serializability under its assumptions, but does not by itself prevent deadlocks.",
          "points": [
            {
              "text": "Strict 2PL holds exclusive locks until transaction end."
            }
          ],
          "example": "Strict 2PL holds exclusive locks until transaction completion, preventing others from consuming uncommitted written data."
        },
        {
          "title": "MVCC vs timestamp ordering",
          "label": "Definition",
          "definition": "MVCC maintains multiple versions of records so readers can observe a consistent snapshot without always blocking writers. Timestamp ordering is a conflict-control approach that orders relevant operations according to transaction timestamps; versioning and ordering are related techniques, rather than identical guarantees.",
          "points": [
            {
              "text": "Timestamp ordering orders conflicting operations using transaction timestamps."
            }
          ],
          "example": "A snapshot reader can continue seeing a previously committed salary while another transaction prepares a new salary version."
        },
        {
          "title": "Transaction example",
          "label": "Definition",
          "definition": "A transfer transaction must treat the debit and credit as one operation and commit only after validating the required business rules. The shown MySQL statements illustrate the boundary, but a complete application must check account existence, available funds, affected rows and failures before deciding to commit.",
          "sql": "START TRANSACTION;\nUPDATE Accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE Accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT; -- or ROLLBACK on failure\n",
          "example": "If the debit succeeds but the destination account does not exist, roll back instead of leaving only the debit committed."
        },
        {
          "title": "How can a lost update happen",
          "label": "Explanation",
          "definition": "The stock example loses an update because both sessions calculate a replacement value from the same old reading. An atomic conditional decrement lets the database perform the change against the current row and report whether stock was available, avoiding that specific stale read-then-write pattern.",
          "points": [
            {
              "text": "One sale disappears from the stored count."
            },
            {
              "text": "An atomic UPDATE stock = stock - 1 WHERE stock > 0 avoids this read-then-overwrite pattern; check the affected-row count to determine whether a unit was available."
            }
          ],
          "example": "UPDATE Inventory SET stock = stock - 1 WHERE id = 1 AND stock > 0 must be followed by an affected-row check."
        },
        {
          "title": "What does optimistic locking look like",
          "label": "Definition",
          "definition": "Optimistic locking makes an update conditional on the row still having the version originally read. Incrementing the version in the same successful update allows competing writers to detect a stale assumption; a zero-row result requires re-reading or conflict handling rather than blindly overwriting.",
          "points": [
            {
              "text": "If zero rows change, another writer may have modified it or the row may be gone."
            },
            {
              "text": "Re-read and resolve the conflict instead of silently overwriting newer data."
            }
          ],
          "example": "UPDATE Document SET body = ?, version = version + 1 WHERE id = ? AND version = ? succeeds only for the expected version."
        },
        {
          "title": "How should an application handle a transaction failure",
          "label": "Explanation",
          "definition": "Handling a transaction failure means returning the database to a known state and deciding whether the entire logical operation can be attempted again. Roll back transactional changes, distinguish retryable conflicts from permanent errors, and avoid duplicating external effects when replaying work.",
          "points": [
            {
              "text": "Keep transactions short and acquire shared resources in a consistent order."
            },
            {
              "text": "Sending an email or charging an external service cannot be undone by a database ROLLBACK; coordinate those actions separately."
            }
          ],
          "example": "Retrying a deadlocked order transaction must not charge the customer's card a second time if that charge already succeeded outside the database."
        },
        {
          "title": "Which transaction statements work in this playground",
          "label": "Explanation",
          "definition": "The browser uses SQLite transaction syntax and a single in-memory connection, so it can demonstrate transaction boundaries and rollback but not the full behavior of several independent server sessions. Features such as MySQL's SELECT FOR UPDATE require a different engine and suitable concurrency setup.",
          "points": [
            {
              "text": "Use the playground to learn commit, rollback and savepoints."
            },
            {
              "text": "A single browser connection cannot demonstrate genuine conflicts between independent database sessions."
            }
          ],
          "example": "Use BEGIN TRANSACTION, SAVEPOINT, ROLLBACK TO and COMMIT for a SQLite playground experiment."
        }
      ]
    },
    {
      "id": 5,
      "title": "Indexing, storage and optimization",
      "examples": [
        {
          "title": "Inspect a composite-index lookup",
          "explanation": "SQLite EXPLAIN QUERY PLAN describes the chosen access path. Compare with the same query before creating the index. This tiny dataset is for understanding the plan, not benchmarking. Reset database removes the experimental index.",
          "sql": "CREATE INDEX IF NOT EXISTS idx_employee_dept_salary\nON Employee(dept_id, salary);\nEXPLAIN QUERY PLAN\nSELECT id, salary FROM Employee\nWHERE dept_id = 1 AND salary >= 60000;",
          "dialect": "SQLite · Playground"
        }
      ],
      "topics": [
        {
          "title": "What is an index",
          "label": "Definition",
          "definition": "An index is an auxiliary structure that organizes selected key values with a way to locate the associated rows. It can reduce searching, joining or sorting work for suitable queries, but it occupies storage and must be maintained when the indexed data changes.",
          "points": [
            {
              "term": "Read benefit",
              "text": "An appropriate index can reduce the work needed for filtering, joining and ordering."
            },
            {
              "term": "Write cost",
              "text": "Inserts, deletes and updates to indexed values require index maintenance."
            },
            {
              "term": "Storage cost",
              "text": "Indexes consume disk space and cache capacity."
            },
            {
              "term": "Decision",
              "text": "Choose indexes for real query patterns and confirm their usefulness with execution plans."
            }
          ],
          "example": "An index on Employee(dept_id, salary) can help find highly paid employees within a particular department."
        },
        {
          "title": "Clustered vs non-clustered index",
          "label": "Definition",
          "definition": "A clustered organization stores the table's row data according to an indexing key, while a secondary index stores a separate path to those rows. The implementation determines the row locator; in InnoDB, secondary index entries include the primary-key value needed to find the clustered record.",
          "points": [
            {
              "text": "InnoDB clusters by primary key (or a fallback key)."
            }
          ],
          "example": "A long InnoDB primary key can increase secondary-index storage because that identifying value is carried in secondary entries."
        },
        {
          "title": "B-tree vs B+ tree",
          "label": "Definition",
          "definition": "B-trees and B+ trees are balanced search structures that keep lookup depth small as data grows. In the usual textbook distinction, B+ trees keep record references at the leaf level and link leaves for efficient ordered traversal, making them well suited to range-oriented database access.",
          "points": [
            {
              "text": "B+ trees store data pointers at leaves and link leaves for efficient range scans."
            }
          ],
          "example": "Finding salaries between 50000 and 60000 can locate the first matching leaf and then traverse adjacent ordered entries."
        },
        {
          "title": "Hash index",
          "label": "Definition",
          "definition": "A hash index maps a search key through a hash function to a bucket containing matching entries. It is useful for equality lookups, but the hash does not preserve key order, so it generally cannot directly support ordered range scans or sorted traversal.",
          "example": "A hash lookup can find an exact session token, but does not naturally find all tokens alphabetically between two values."
        },
        {
          "title": "Composite index and leftmost prefix",
          "label": "Definition",
          "definition": "A composite index orders entries using several columns in a defined sequence, typically comparing the first column before subsequent ones. The leftmost-prefix rule explains why ordinary lookups usually benefit most from conditions beginning with the leading columns; specialized optimizer strategies can provide exceptions.",
          "points": [
            {
              "text": "A query on b alone may not benefit from an ordinary prefix lookup."
            }
          ],
          "example": "An index on (dept_id, salary) groups salaries within each department, rather than creating one global salary ordering."
        },
        {
          "title": "Covering index",
          "label": "Definition",
          "definition": "A covering index contains the indexed values needed to answer a particular query without fetching additional columns from the base row in a suitable plan. Coverage belongs to the index-query combination, not to an index in isolation, and some engines still perform visibility checks.",
          "example": "An index on (dept_id, salary) can cover a query selecting only those two columns while filtering dept_id."
        },
        {
          "title": "Dense vs sparse index",
          "label": "Definition",
          "definition": "A dense index has an entry for each search-key value or record according to its design, while a sparse index records only selected positions in ordered data. A sparse lookup finds a starting position and then scans the nearby data, reducing index size at the cost of extra searching.",
          "example": "A sparse index can point to the first key on each sorted page rather than every record on that page."
        },
        {
          "title": "When should indexes be avoided",
          "label": "Explanation",
          "definition": "Avoid an index when its storage and write-maintenance costs outweigh the benefit to actual queries. Redundant indexes, rarely used indexes and indexes poorly aligned with predicates can waste resources, but low selectivity alone is not enough to prove an index is useless.",
          "example": "An index on a two-value status column might still help a query selecting a very rare status or covering its result columns."
        },
        {
          "title": "Full scan vs index scan",
          "label": "Definition",
          "definition": "A table scan reads table data, while an index scan reads index entries; an index seek or range search uses key ordering to target a smaller part of an index. A plan can still read many entries, so the presence of an index does not imply little work.",
          "points": [
            {
              "text": "A selective index seek/range scan can be cheaper, but full scans may win for large result sets."
            }
          ],
          "example": "Retrieving nearly every column from nearly every row can favor a table scan over many secondary-index row lookups."
        },
        {
          "title": "Three-schema architecture",
          "label": "Definition",
          "definition": "The three-schema architecture separates the views exposed to users, the complete logical database structure and the physical storage implementation. This separation supports data independence: some storage or logical changes can be absorbed at their layer without forcing all applications to change.",
          "points": [
            {
              "term": "External level",
              "text": "The subset or view of the database exposed to a particular user or application."
            },
            {
              "term": "Conceptual level",
              "text": "The logical structure of the whole database, including entities, relationships and constraints."
            },
            {
              "term": "Internal level",
              "text": "How records, pages and indexes are physically stored."
            },
            {
              "term": "Data independence",
              "text": "Allows some changes at one level without forcing changes at higher levels; physical and logical independence address different boundaries."
            }
          ]
        },
        {
          "title": "1-tier vs 2-tier vs 3-tier",
          "label": "Definition",
          "definition": "Application tiers describe the separation of interface, application logic and data management responsibilities. A tier is a deployment or responsibility boundary rather than a database normal form; more tiers can improve separation and control but also add communication and operational complexity.",
          "points": [
            {
              "term": "One tier",
              "text": "The interface and database operate locally within one application or environment."
            },
            {
              "term": "Two tiers",
              "text": "A client application connects directly to a database server."
            },
            {
              "term": "Three tiers",
              "text": "The client communicates with an application server that applies business logic and accesses the database."
            }
          ]
        },
        {
          "title": "Pages, blocks and buffers",
          "label": "Definition",
          "definition": "Databases transfer and manage data in units such as pages, which can contain several records or index entries. A buffer pool keeps frequently used pages in memory so repeated access need not repeatedly read storage; dirty pages also need coordinated flushing and recovery protection.",
          "points": [
            {
              "text": "The buffer pool caches pages in memory to reduce disk access."
            }
          ],
          "example": "Reading one employee can bring an entire page into memory, making later access to nearby records cheaper."
        },
        {
          "title": "Row vs column storage",
          "label": "Definition",
          "definition": "Row-oriented storage places a record's column values together, which suits retrieving or changing complete records. Column-oriented storage groups values from the same column, often improving compression and large analytical scans that need only a few attributes; hybrid designs combine these approaches.",
          "example": "A sales report summing one amount column can avoid reading every customer's address in a column-oriented layout."
        },
        {
          "title": "What is EXPLAIN",
          "label": "Definition",
          "definition": "EXPLAIN describes the execution strategy selected by the optimizer, such as access paths, join order and estimated row counts. It helps test a performance hypothesis; execution-analyzing variants run the query and provide actual measurements, so estimates should not be mistaken for observed work.",
          "points": [
            {
              "text": "EXPLAIN ANALYZE executes supported queries and reports actual timing/rows."
            }
          ],
          "example": "An estimated one-row lookup that actually reads thousands of rows suggests checking statistics, data skew or the predicate assumptions."
        },
        {
          "title": "SARGable query",
          "label": "Definition",
          "definition": "A SARGable predicate is written in a form that can support an effective index search for the available index structure. Applying a function or incompatible conversion to an indexed column can prevent an ordinary key search, although expression indexes and optimizer transformations can change the outcome.",
          "points": [
            {
              "text": "Avoid unnecessary functions on indexed columns."
            }
          ],
          "example": "hire_date >= '2025-01-01' AND hire_date < '2026-01-01' can use a normal date index more directly than extracting a year from every row."
        },
        {
          "title": "N+1 query problem",
          "label": "Definition",
          "definition": "The N+1 problem occurs when an application loads a collection in one query and then issues another query for each member to obtain related data. Even individually quick queries can become expensive through repeated network trips and repeated database work, so batching or suitable joins often help.",
          "points": [
            {
              "text": "Batch queries or joins reduce round trips."
            }
          ],
          "example": "Loading 100 orders and then fetching each customer's name separately creates 101 queries instead of a planned batch or joined retrieval."
        },
        {
          "title": "Offset vs keyset pagination",
          "label": "Definition",
          "definition": "Offset pagination skips a counted number of ordered rows, while keyset pagination continues after the last seen ordering key. Large offsets can require processing many discarded rows; keyset avoids that skip but needs a stable ordering and does not naturally jump to an arbitrary page number.",
          "points": [
            {
              "text": "WHERE id > 100 ORDER BY id LIMIT 20."
            }
          ],
          "example": "For ascending IDs, use WHERE id > 100 ORDER BY id LIMIT 20; a nonunique sort needs a combined continuation key."
        },
        {
          "title": "How do you pick the column order of a composite index",
          "label": "Explanation",
          "definition": "Choose composite-index column order according to how queries restrict and order data, rather than by a universal rule such as putting the most selective column first. Leading equality conditions often establish a useful prefix, followed by a range or ordering need, but the final plan must confirm the choice.",
          "points": [
            {
              "text": "A query filtering only salary usually cannot use the same ordinary leftmost-prefix lookup."
            },
            {
              "text": "Equality conditions followed by range or ordering needs are a useful starting point, then verify the chosen plan."
            }
          ],
          "example": "Filtering one department and a salary range often suits (dept_id, salary); querying salary alone is a different access pattern."
        },
        {
          "title": "Why might the optimizer ignore an index",
          "label": "Explanation",
          "definition": "An optimizer can ignore an available index when its estimated total cost exceeds another plan's cost. Large result sets, many base-row fetches, small tables, stale statistics and expressions can all affect the decision, so availability and actual usefulness are different questions.",
          "points": [
            {
              "text": "Small tables, stale statistics, expressions on indexed columns and incompatible comparisons can also affect the plan."
            },
            {
              "text": "An available index is an option for the optimizer, not a command to use it."
            }
          ],
          "example": "If 95 percent of employee rows match, scanning the table may be cheaper than locating and fetching almost every row through an index."
        },
        {
          "title": "How do you measure an optimization",
          "label": "Explanation",
          "definition": "Measure an optimization by comparing a defined workload before and after one justified change under comparable conditions. Include realistic data sizes, parameter distributions, concurrency and cache effects, and examine execution plans so a timing improvement has a plausible explanation rather than relying on one lucky run.",
          "points": [
            {
              "text": "Inspect the execution plan, make one justified change, and compare on realistic data."
            },
            {
              "text": "A plan from a tiny sample database teaches access patterns but does not predict production latency."
            }
          ],
          "example": "Record both rows examined and latency when testing an index; a tiny sample database may show a plan change without meaningful timing evidence."
        },
        {
          "title": "How do you write an index-friendly date range",
          "label": "Explanation",
          "definition": "An index-friendly date range compares the stored date column directly against lower and upper bounds instead of transforming every row's value. A half-open interval includes the start and excludes the next period's start, which also handles times late on the final day cleanly.",
          "points": [
            {
              "text": "Wrapping the column in a function can prevent an ordinary index search unless a suitable expression index or optimizer transformation applies."
            }
          ],
          "example": "For 2025, filter hire_date >= '2025-01-01' AND hire_date < '2026-01-01' rather than using an end time that might miss fractional seconds."
        }
      ]
    },
    {
      "id": 6,
      "title": "Security, recovery and distributed databases",
      "examples": [
        {
          "title": "Understand aggregation grain",
          "explanation": "This small analytical report produces one row per status from transactional order data. An OLTP application would more often retrieve or change an individual order.",
          "sql": "SELECT status, COUNT(*) AS order_count, SUM(amount) AS total_amount\nFROM Orders\nGROUP BY status\nORDER BY status;",
          "dialect": "SQLite · Playground"
        }
      ],
      "topics": [
        {
          "title": "SQL injection",
          "label": "Definition",
          "definition": "SQL injection occurs when untrusted input becomes part of a statement's SQL structure instead of remaining data. Parameter binding separates values from the command, while allowlisting controls dynamic identifiers; escaping alone is a fragile replacement for that separation.",
          "points": [
            {
              "text": "Prevent it using parameterized queries, allowlisted identifiers, least privilege and safe error handling; escaping alone is not the preferred defense."
            }
          ],
          "example": "A name containing a quote must be passed as a bound value, not inserted into a concatenated SQL string."
        },
        {
          "title": "Authentication vs authorization",
          "label": "Definition",
          "definition": "Authentication establishes which identity is connecting; authorization checks what that identity may access or change. A successful login should not imply unrestricted database privileges, so applications and database roles should receive only the permissions needed for their responsibilities.",
          "points": [
            {
              "term": "Authentication",
              "text": "Verifies who is connecting, for example through credentials or an identity provider."
            },
            {
              "term": "Authorization",
              "text": "Checks permissions to read or modify specific objects and perform operations."
            },
            {
              "term": "Least privilege",
              "text": "Grant only the capabilities needed for the application's work. GRANT and REVOKE manage SQL privileges in supporting database systems."
            }
          ]
        },
        {
          "title": "Backup vs recovery",
          "label": "Definition",
          "definition": "A backup preserves a recoverable copy of data, whereas recovery restores a usable database after loss or failure. Recovery can include restoring copies and replaying logs; a backup strategy is incomplete until its restoration process and acceptable data-loss window have been tested.",
          "points": [
            {
              "term": "Backup",
              "text": "Creates a copy that can outlast corruption, deletion or loss of the running database."
            },
            {
              "term": "Recovery",
              "text": "Restores a backup and, where available, replays logs to reach a desired recovery point."
            },
            {
              "term": "Verification",
              "text": "Test restoration regularly; the existence of a backup file alone does not prove that it is usable."
            }
          ]
        },
        {
          "title": "WAL, checkpoints, undo and redo",
          "label": "Definition",
          "definition": "Write-ahead logging requires relevant log information to reach durable storage before corresponding changed data pages are persisted. Checkpoints limit recovery work, redo reapplies logged changes where needed, and undo reverses incomplete work in designs that use it; engine architectures implement these roles differently.",
          "points": [
            {
              "text": "Checkpoints bound recovery work."
            },
            {
              "text": "Undo reverses incomplete changes; redo reapplies logged changes as required."
            }
          ],
          "example": "After a crash, recovery can reconstruct committed changes from durable log records even when some updated pages had not yet been flushed."
        },
        {
          "title": "OLTP vs OLAP",
          "label": "Definition",
          "definition": "OLTP supports the short, frequent operations that run an application, while OLAP supports broader analysis across many records and often historical data. The distinction concerns workload shape and goals, influencing schema design, storage layout, indexing and acceptable response times.",
          "points": [
            {
              "term": "OLTP",
              "text": "Online Transaction Processing: many short operations on individual records, such as creating an order or updating stock."
            },
            {
              "term": "OLAP",
              "text": "Online Analytical Processing: larger scans and aggregations, such as reporting monthly revenue by region."
            }
          ]
        },
        {
          "title": "Partitioning vs sharding",
          "label": "Definition",
          "definition": "Partitioning divides a logical dataset into manageable parts according to a rule, while sharding distributes parts across independently managed database nodes. Both require a placement key, but sharding adds cross-node routing, balancing and transaction challenges that local table partitioning may not have.",
          "points": [
            {
              "text": "Both can use range or hash keys."
            }
          ],
          "example": "Orders can be partitioned by month on one server, or sharded by customer_id across several servers."
        },
        {
          "title": "Replication",
          "label": "Definition",
          "definition": "Replication maintains copies of database data on multiple nodes by propagating changes from a source or coordinated writers. It can improve read capacity and resilience, but lag, conflict handling and failover guarantees depend on the replication design; copied mistakes remain copied mistakes.",
          "points": [
            {
              "text": "Asynchronous replicas may lag."
            }
          ],
          "example": "An asynchronous replica can serve reports while briefly missing a newly committed order."
        },
        {
          "title": "CAP theorem",
          "label": "Definition",
          "definition": "CAP states that during a network partition, a distributed system cannot guarantee both linearizable consistency and availability for every request to a non-failing node. It is a statement about behavior under communication failure, not a rule that systems simply choose any two desirable properties at all times.",
          "points": [
            {
              "text": "It must trade one against the other."
            }
          ],
          "example": "Disconnected replicas must either coordinate by refusing some work or accept the possibility that clients observe incompatible histories."
        },
        {
          "title": "ACID vs BASE",
          "label": "Definition",
          "definition": "ACID describes transaction properties, while BASE describes an approach favoring availability and eventual convergence under suitable conditions. They discuss different aspects of system behavior, so a system may use strong local transactions while asynchronously propagating data between components rather than fitting one universal label.",
          "points": [
            {
              "text": "BASE describes basically available, soft state, eventually consistent approaches; they are not mutually exclusive at system level."
            }
          ],
          "example": "A service can commit an order transaction locally and update a reporting replica later."
        },
        {
          "title": "Horizontal vs vertical scaling",
          "label": "Definition",
          "definition": "Vertical scaling increases the resources of an existing node, while horizontal scaling adds nodes and distributes responsibility. Adding hardware and distributing data solve capacity problems differently, and horizontal scaling requires a design for routing, coordination and uneven workloads rather than merely starting more servers.",
          "points": [
            {
              "term": "Vertical scaling",
              "text": "Add CPU, memory or storage capacity to an existing node."
            },
            {
              "term": "Horizontal scaling",
              "text": "Add nodes and distribute work; this introduces coordination and data-placement decisions."
            }
          ]
        },
        {
          "title": "NoSQL types",
          "label": "Definition",
          "definition": "NoSQL includes several data models rather than one kind of database: document, key-value, wide-column and graph systems organize access differently. Select a model by the operations and relationships it serves, and evaluate transaction and consistency guarantees for the particular product and configuration.",
          "points": [
            {
              "text": "Choose based on data relationships and query patterns."
            }
          ],
          "example": "A graph model represents nodes and edges explicitly, while a key-value model retrieves a value by a known key."
        },
        {
          "title": "Data warehouse, star and snowflake schema",
          "label": "Definition",
          "definition": "A data warehouse integrates data for historical analysis and reporting, often using fact tables for measured events and dimensions for descriptive context. A star schema keeps dimensions relatively denormalized; a snowflake schema splits some dimension relationships into additional normalized tables.",
          "points": [
            {
              "text": "Star schema has a central fact table and denormalized dimensions; snowflake normalizes dimensions."
            }
          ],
          "example": "A Sales fact table can reference Date, Product and Store dimensions to report revenue by month and region."
        },
        {
          "title": "Connection pooling",
          "label": "Definition",
          "definition": "Connection pooling reuses a bounded set of established database connections instead of opening a new connection for every request. It reduces setup overhead and controls concurrency, but pooled sessions need correct cleanup so transaction state or session settings do not leak between callers.",
          "example": "Return a connection only after committing or rolling back its transaction; otherwise the next request can inherit unfinished work."
        },
        {
          "title": "Relational algebra",
          "label": "Definition",
          "definition": "Relational algebra is a formal collection of operations that transform relations into other relations. It provides a foundation for reasoning about queries and optimizer rewrites; mathematical relations use set semantics, whereas SQL commonly preserves duplicates unless explicitly told to remove them.",
          "example": "Selection keeps matching rows, projection keeps chosen attributes, and a join combines compatible facts using a condition."
        },
        {
          "title": "What does a parameterized query protect",
          "label": "Definition",
          "definition": "A parameterized query fixes the statement's structure and passes user-supplied values separately, so a value cannot become executable syntax through quoting tricks. Parameters normally represent values rather than identifiers or keywords, so dynamic table names and sort directions still need strict allowed choices.",
          "points": [
            {
              "text": "Parameters generally cannot replace table names, column names or ASC/DESC keywords."
            },
            {
              "text": "For dynamic sorting, map an allowed user choice to a known identifier rather than inserting arbitrary text."
            }
          ],
          "example": "Bind a requested salary threshold, but map a requested sort field to one of a few known column names."
        },
        {
          "title": "Why is replication not a backup",
          "label": "Explanation",
          "definition": "Replication is not a replacement for backups because it usually propagates the current changes, including accidental deletions or corruption that reaches the replication stream. Recoverable historical copies, retention policies and tested restore procedures protect against failures that live replicas may faithfully reproduce.",
          "points": [
            {
              "text": "Keep recoverable backups with retention and test restoring them."
            },
            {
              "text": "Recovery point objective describes acceptable data loss; recovery time objective describes acceptable downtime."
            },
            {
              "text": "Use these targets to choose backup frequency and recovery procedures."
            }
          ],
          "example": "If a faulty statement deletes every order and replicates successfully, a pre-deletion backup or recoverable log history is still needed."
        },
        {
          "title": "How does replica lag affect a user",
          "label": "Explanation",
          "definition": "Replica lag is the delay between a change committing at its source and becoming visible at a replica. It can make a user's follow-up read appear to undo a successful write, so applications needing read-your-writes behavior must choose routing or consistency mechanisms deliberately.",
          "points": [
            {
              "text": "Reading a just-edited profile from that replica can show old values."
            },
            {
              "text": "Workloads needing read-your-writes behavior may route follow-up reads to the primary or use a consistency mechanism."
            }
          ],
          "example": "After saving a new profile name on the primary, immediately reading an asynchronous replica can briefly show the old name."
        },
        {
          "title": "What is a concrete CAP tradeoff",
          "label": "Definition",
          "definition": "A concrete CAP decision appears when nodes cannot communicate but clients continue sending requests. A system that preserves one linearizable history may reject or delay operations on an isolated side, while continuing to serve independently can require weaker consistency and later conflict handling.",
          "points": [
            {
              "text": "CAP availability is a specific guarantee about requests to non-failing nodes during a partition, not a general uptime percentage."
            }
          ],
          "example": "Two isolated nodes cannot both independently confirm ownership of the same last ticket while also guaranteeing one immediately consistent history."
        }
      ]
    },
    {
      "id": 7,
      "title": "SQL fundamentals and functions",
      "examples": [
        {
          "title": "Classify rows using CASE",
          "explanation": "NULL is handled explicitly before numeric comparisons. CASE chooses the first true branch, and the final ORDER BY gives reproducible output.",
          "sql": "SELECT id, name,\n  CASE\n    WHEN salary IS NULL THEN 'Unknown'\n    WHEN salary >= 70000 THEN 'High'\n    ELSE 'Standard'\n  END AS salary_band\nFROM Employee\nORDER BY id;",
          "dialect": "SQLite · Playground"
        }
      ],
      "topics": [
        {
          "title": "SQL vs MySQL",
          "label": "Definition",
          "definition": "SQL is a language used to define, query and manipulate relational data, while MySQL is one database management system that implements it. Different systems share many SQL concepts but differ in functions, types and supported features, so knowing SQL does not mean every statement is portable unchanged.",
          "points": [
            {
              "text": "MySQL is a database system implementing SQL with its own extensions."
            }
          ],
          "example": "SELECT works in both MySQL and SQLite, but their date arithmetic and stored-program syntax differ."
        },
        {
          "title": "DDL, DML, DQL, DCL, TCL",
          "label": "Definition",
          "definition": "SQL command categories describe the purpose of a statement: defining structures, changing rows, retrieving results, controlling privileges or managing transactions. These labels help organize learning, but they are classifications rather than separate execution engines, and some sources classify SELECT as part of DML.",
          "points": [
            {
              "term": "DDL — Data Definition Language",
              "text": "Defines or changes structures: CREATE, ALTER, DROP and, in supporting databases, TRUNCATE."
            },
            {
              "term": "DML — Data Manipulation Language",
              "text": "Changes stored rows: INSERT, UPDATE and DELETE."
            },
            {
              "term": "DQL — Data Query Language",
              "text": "Retrieves rows using SELECT; some classifications include SELECT within DML."
            },
            {
              "term": "DCL — Data Control Language",
              "text": "Manages access through GRANT and REVOKE in supporting databases."
            },
            {
              "term": "TCL — Transaction Control Language",
              "text": "Controls transaction boundaries using COMMIT, ROLLBACK and SAVEPOINT."
            }
          ]
        },
        {
          "title": "DELETE vs TRUNCATE vs DROP",
          "label": "Definition",
          "definition": "DELETE removes rows from an existing table, TRUNCATE removes all rows through a database-specific operation, and DROP removes the table object itself. Their filtering, logging and transaction behavior differ, so selecting a command requires understanding both its target and the particular engine's guarantees.",
          "points": [
            {
              "term": "DELETE",
              "text": "Removes rows, optionally restricted by WHERE, while keeping the table definition."
            },
            {
              "term": "TRUNCATE",
              "text": "Removes all rows while retaining the table. In MySQL it implicitly commits and resets AUTO_INCREMENT; SQLite has no TRUNCATE statement."
            },
            {
              "term": "DROP",
              "text": "Removes the table object, including its stored data and definition."
            }
          ],
          "note": "Always name the database when discussing rollback behavior for schema operations."
        },
        {
          "title": "CHAR vs VARCHAR",
          "label": "Definition",
          "definition": "CHAR and VARCHAR represent fixed-length and variable-length character data in MySQL, with different storage and trailing-space behavior. Choose according to the meaning and permitted length of a value, and check collation and comparison rules rather than assuming one type is always faster.",
          "points": [
            {
              "text": "Use CHAR for fixed-size codes and VARCHAR for names."
            }
          ],
          "example": "CHAR can suit a fixed-format country code; VARCHAR usually suits names whose lengths vary."
        },
        {
          "title": "DECIMAL vs FLOAT",
          "label": "Definition",
          "definition": "DECIMAL stores decimal values with a declared precision and scale, while FLOAT stores an approximate binary floating-point value. Exact decimal arithmetic is often needed for money, whereas approximation can suit scientific measurements; storage and arithmetic rules still depend on the database engine.",
          "points": [
            {
              "text": "FLOAT is approximate binary floating point."
            }
          ],
          "example": "In MySQL, DECIMAL(12,2) represents amounts to two decimal places; declaring DECIMAL in SQLite does not provide MySQL's fixed-point guarantees."
        },
        {
          "title": "DATE vs DATETIME vs TIMESTAMP",
          "label": "Definition",
          "definition": "DATE represents a calendar date without a time, while MySQL DATETIME stores date-time fields and TIMESTAMP applies conversion between the session time zone and UTC. Choosing a type requires deciding whether a value is a local calendar fact or an instant in time, not simply whether it includes hours.",
          "example": "A birthday is a date; an event recorded across regions needs an explicit time-zone policy."
        },
        {
          "title": "AUTO_INCREMENT and aliases",
          "label": "Definition",
          "definition": "AUTO_INCREMENT is a MySQL mechanism that supplies generated numeric identifiers when rows are inserted; an alias is a query-local name for a result expression or table. They solve unrelated problems: one creates stored identity values, while the other improves statement readability.",
          "points": [
            {
              "text": "AS gives a temporary column or table name in a query."
            }
          ],
          "example": "salary * 12 AS annual_salary names a result column without adding an annual_salary column to Employee."
        },
        {
          "title": "WHERE, DISTINCT, ORDER BY, LIMIT and OFFSET",
          "label": "Definition",
          "definition": "These SELECT clauses control different stages of the result: WHERE filters rows, DISTINCT removes repeated result combinations, ORDER BY defines presentation, and LIMIT with OFFSET selects a slice. Treating them as interchangeable changes the question being answered and can produce unstable pagination.",
          "points": [
            {
              "term": "WHERE",
              "text": "Retains rows whose condition evaluates to TRUE."
            },
            {
              "term": "DISTINCT",
              "text": "Removes duplicate result rows across the selected expressions."
            },
            {
              "term": "ORDER BY",
              "text": "Sorts the final result; add a unique tie-breaker when a deterministic order is required."
            },
            {
              "term": "LIMIT",
              "text": "Restricts the number of rows returned."
            },
            {
              "term": "OFFSET",
              "text": "Skips an initial number of result rows; large offsets can become expensive."
            }
          ]
        },
        {
          "title": "Operators",
          "label": "Definition",
          "definition": "Operators build expressions and predicates from values: comparisons test relationships, logical operators combine conditions, and membership or pattern operators express common tests. SQL also has UNKNOWN for NULL-related comparisons, so ordinary two-valued intuition does not cover every condition.",
          "points": [
            {
              "term": "AND / OR / NOT",
              "text": "Combine or negate conditions. Use parentheses when mixing them to make the intended precedence clear."
            },
            {
              "term": "IN",
              "text": "Tests whether a value matches a member of a set; NULLs require careful handling, especially with NOT IN."
            },
            {
              "term": "BETWEEN",
              "text": "Tests an inclusive range: both endpoints are included."
            },
            {
              "term": "LIKE",
              "text": "Matches a pattern; % represents a sequence of characters and _ represents one character. Case behavior depends on the database and collation."
            }
          ]
        },
        {
          "title": "NULL and three-valued logic",
          "label": "Definition",
          "definition": "NULL is a marker for missing, unknown or inapplicable information, rather than a normal value equal to an empty string or zero. Most ordinary comparisons involving NULL produce UNKNOWN; WHERE keeps only TRUE, making explicit IS NULL tests and careful boolean logic essential.",
          "points": [
            {
              "text": "Comparisons with NULL usually yield UNKNOWN; WHERE retains only TRUE."
            },
            {
              "text": "Use IS NULL, not = NULL."
            }
          ],
          "example": "salary = NULL does not find missing salaries; salary IS NULL does."
        },
        {
          "title": "String functions",
          "label": "Definition",
          "definition": "String functions inspect or transform text, such as changing case, extracting characters or joining values, without necessarily changing the stored row. Function names, indexing, character encoding, collation and NULL behavior vary across engines, so use the dialect-specific behavior when constructing a query.",
          "points": [
            {
              "term": "CONCAT",
              "text": "Joins strings together; SQLite examples can use the || operator."
            },
            {
              "term": "LENGTH / CHAR_LENGTH",
              "text": "LENGTH counts bytes in MySQL; CHAR_LENGTH counts characters. SQLite length() counts characters for text."
            },
            {
              "term": "UPPER / LOWER",
              "text": "Convert letter case according to the engine's character handling."
            },
            {
              "term": "SUBSTRING",
              "text": "Extracts part of a string."
            },
            {
              "term": "TRIM",
              "text": "Removes surrounding spaces by default."
            },
            {
              "term": "REPLACE",
              "text": "Substitutes occurrences of a specified substring."
            }
          ]
        },
        {
          "title": "Numeric functions",
          "label": "Definition",
          "definition": "Numeric functions transform numbers or compute values such as magnitude, rounding and remainder. Their results depend on the function's mathematical rule and the underlying numeric type, so rounding an approximate floating-point value is not identical to choosing an exact decimal representation.",
          "points": [
            {
              "term": "ROUND",
              "text": "Rounds to a specified precision; floating-point representation can affect results."
            },
            {
              "term": "ABS",
              "text": "Returns the absolute value, removing the sign."
            },
            {
              "term": "CEIL / FLOOR",
              "text": "Round toward positive infinity and negative infinity respectively: CEIL(-1.2) = -1 and FLOOR(-1.2) = -2."
            },
            {
              "term": "MOD",
              "text": "Returns the remainder from division. Exact syntax and negative-number behavior vary across engines."
            }
          ]
        },
        {
          "title": "Date functions",
          "label": "Definition",
          "definition": "Date functions obtain the current date-time, extract calendar components and calculate differences or shifted dates. Their syntax and interpretation depend on the engine, stored representation and time-zone policy; date arithmetic should also make interval boundaries explicit instead of relying on formatting alone.",
          "points": [
            {
              "term": "NOW / CURRENT_DATE",
              "text": "Return the current date-time and current date respectively."
            },
            {
              "term": "YEAR / MONTH / DAY / EXTRACT",
              "text": "Retrieve components such as the year or month."
            },
            {
              "term": "DATEDIFF",
              "text": "Returns the difference in days between two date values in MySQL."
            },
            {
              "term": "DATE_ADD / DATE_SUB",
              "text": "Shift a date by a specified interval."
            },
            {
              "term": "SQLite equivalents",
              "text": "Use strftime('%Y', hire_date) for a year and date('now', '-7 days') for a date shift in the playground."
            }
          ]
        },
        {
          "title": "NULL functions",
          "label": "Definition",
          "definition": "NULL-handling functions make missing-value behavior explicit within an expression. COALESCE selects a fallback, IFNULL is a two-argument alternative in supporting engines, and NULLIF can convert a sentinel value into NULL; choose a replacement only when it preserves the meaning of the data.",
          "points": [
            {
              "term": "COALESCE(a, b, ...)",
              "text": "Returns the first non-NULL argument, or NULL if all arguments are NULL."
            },
            {
              "term": "IFNULL(a, b)",
              "text": "Returns b when a is NULL; otherwise returns a. Available in MySQL and SQLite."
            },
            {
              "term": "NULLIF(a, b)",
              "text": "Returns NULL when a equals b; otherwise returns a. NULLIF(denominator, 0) can prevent division by zero by producing a NULL denominator."
            }
          ]
        },
        {
          "title": "CAST vs CONVERT",
          "label": "Definition",
          "definition": "CAST explicitly converts an expression to a requested type, while MySQL CONVERT supports type conversion and character-set conversion through its own syntax. Conversion can affect precision, comparisons and index use, and permissive conversions may hide invalid input rather than validating it.",
          "points": [
            {
              "text": "Syntax differs across engines."
            }
          ],
          "example": "CAST('123' AS INTEGER) is meaningful in SQLite, but converting an identifier to a number can destroy significant leading zeros."
        },
        {
          "title": "CASE WHEN",
          "label": "Definition",
          "definition": "CASE is a conditional SQL expression that returns a value from the first matching branch. It can classify rows, control sorting or build conditional aggregates; without a matching branch and without ELSE it returns NULL, so branch order and fallback behavior should be intentional.",
          "points": [
            {
              "text": "MySQL IF is a simpler two-branch function."
            }
          ],
          "example": "Put salary >= 90000 before salary >= 70000 if the first branch represents the highest salary band."
        },
        {
          "title": "Basic query example",
          "label": "Definition",
          "definition": "This query combines row filtering, duplicate elimination, alphabetical ordering and a result limit to answer a specific retrieval question. Each clause has a different role: the salary and name predicates restrict candidates, while DISTINCT and ORDER BY operate on the selected name results.",
          "sql": "SELECT DISTINCT name FROM Employee\nWHERE salary BETWEEN 30000 AND 60000 AND name LIKE 'A%'\nORDER BY name LIMIT 10;\n",
          "example": "Two qualifying employees with the same name produce one name because the query selects DISTINCT name rather than employee identifiers."
        },
        {
          "title": "How do NULL and boolean conditions interact",
          "label": "Explanation",
          "definition": "SQL conditions involving missing values must account for UNKNOWN as well as TRUE and FALSE. A NULL salary cannot satisfy an ordinary greater-than comparison, and negating an unknown result does not make it true; use explicit missing-value logic to include such rows deliberately.",
          "points": [
            {
              "text": "WHERE discards both FALSE and UNKNOWN, so use salary IS NULL to find missing values."
            },
            {
              "text": "COALESCE(salary, 0) is useful only when treating missing salary as zero matches the business meaning."
            }
          ],
          "example": "NOT (salary > 50000) still excludes NULL salaries; add OR salary IS NULL if the report should include them."
        },
        {
          "title": "Why should LIMIT include an ordering rule",
          "label": "Explanation",
          "definition": "LIMIT chooses a number of rows from the query's output, but it does not define which qualifying rows should come first. ORDER BY must specify the business ordering, and a unique tie-breaker is needed when equal sort values would otherwise make the chosen page ambiguous.",
          "points": [
            {
              "text": "ORDER BY salary DESC alone still leaves ties unordered; add id as a unique tie-breaker for reproducible pages."
            },
            {
              "text": "Choose explicitly how NULLs and tied values should behave."
            }
          ],
          "example": "ORDER BY salary DESC, id ASC LIMIT 5 picks a repeatable set of five employees even when salaries tie."
        },
        {
          "title": "How does CASE handle multiple matching conditions",
          "label": "Explanation",
          "definition": "When several CASE conditions could be true, SQL uses the first true WHEN branch and does not choose the most specific branch automatically. Put the branches in the intended priority order and provide an ELSE result when unmatched rows should have a meaningful label.",
          "points": [
            {
              "text": "Put narrower conditions before broader ones when they overlap."
            },
            {
              "text": "Include ELSE when unmatched rows should receive a specific label; without it, unmatched rows return NULL."
            }
          ],
          "example": "If salary >= 50000 comes before salary >= 90000, a salary of 100000 receives the earlier branch's label."
        },
        {
          "title": "Which function syntax differs in SQLite",
          "label": "Explanation",
          "definition": "The playground runs SQLite, whose function names, operators and type behavior differ from the MySQL theory used elsewhere in the notes. Translate expressions according to their intended behavior rather than only renaming functions, especially for concatenation, dates, integer division and exact numeric arithmetic.",
          "points": [
            {
              "text": "SQLite has no TRUNCATE statement and uses different type rules from MySQL."
            },
            {
              "text": "The examples labeled SQLite below can run in the playground; MySQL-specific theory needs a MySQL server."
            }
          ],
          "example": "In SQLite, use name"
        }
      ]
    },
    {
      "id": 8,
      "title": "Aggregation, joins and subqueries",
      "examples": [
        {
          "title": "Count employees including empty departments",
          "explanation": "COUNT(e.id) returns zero for a department with no matching employee. COUNT(*) would count its NULL-extended join row as one.",
          "sql": "SELECT d.id, d.name, COUNT(e.id) AS employee_count\nFROM Department AS d\nLEFT JOIN Employee AS e ON e.dept_id = d.id\nGROUP BY d.id, d.name\nORDER BY d.id;",
          "dialect": "SQLite · Playground"
        }
      ],
      "topics": [
        {
          "title": "Aggregate functions",
          "label": "Definition",
          "definition": "Aggregate functions summarize a set of input values into one result, either over the whole input or separately within each group. COUNT, SUM, AVG, MIN and MAX answer different questions, and their handling of NULL and empty input affects the meaning of a report.",
          "points": [
            {
              "term": "COUNT(*)",
              "text": "Counts every input row, including rows containing NULL values."
            },
            {
              "term": "COUNT(column)",
              "text": "Counts rows where the selected expression is not NULL."
            },
            {
              "term": "COUNT(DISTINCT column)",
              "text": "Counts different non-NULL values of the expression."
            },
            {
              "term": "SUM and AVG",
              "text": "Calculate a total and average over non-NULL values."
            },
            {
              "term": "MIN and MAX",
              "text": "Return the smallest and largest non-NULL values."
            }
          ],
          "note": "An empty input returns 0 for COUNT; SUM, AVG, MIN and MAX return NULL. Use COALESCE only when substituting a value matches the report meaning."
        },
        {
          "title": "GROUP BY vs ORDER BY",
          "label": "Definition",
          "definition": "GROUP BY forms groups of rows that share selected grouping values so aggregate expressions can summarize each group. ORDER BY arranges the resulting rows for presentation; grouping does not guarantee output order, and sorting does not reduce multiple rows into one summary.",
          "points": [
            {
              "text": "GROUP BY does not guarantee sorting."
            }
          ],
          "example": "GROUP BY dept_id produces department totals; ORDER BY total_salary DESC displays those totals from highest to lowest."
        },
        {
          "title": "WHERE vs HAVING",
          "label": "Definition",
          "definition": "WHERE filters individual input rows before grouping, while HAVING filters groups based on aggregate results or grouping values. Placing a condition in the wrong stage can change which rows contribute to a total, so decide whether the rule describes qualifying records or qualifying summaries.",
          "example": "WHERE salary > 0 selects employee rows; HAVING AVG(salary) > 60000 selects departments after their averages are calculated."
        },
        {
          "title": "Conditional aggregation",
          "label": "Definition",
          "definition": "Conditional aggregation applies a condition inside an aggregate so several related measures can be computed in one grouped query. CASE chooses the value contributed by each row, while SUM, COUNT or another aggregate combines those contributions; ELSE and NULL handling determine what is counted.",
          "example": "SUM(CASE WHEN status = 'Paid' THEN amount ELSE 0 END) totals only paid amounts within each customer group."
        },
        {
          "title": "ROLLUP vs CUBE",
          "label": "Definition",
          "definition": "ROLLUP and CUBE add subtotal grouping sets to a grouped report, but generate different combinations. ROLLUP follows a hierarchy of grouping columns, while CUBE considers every combination; supporting syntax varies, and MySQL offers WITH ROLLUP rather than native CUBE.",
          "points": [
            {
              "text": "CUBE generates all grouping combinations; MySQL supports WITH ROLLUP but not native CUBE."
            }
          ],
          "example": "With region and product, ROLLUP can generate region-product totals, region subtotals and a grand total."
        },
        {
          "title": "INNER vs LEFT vs RIGHT vs FULL JOIN",
          "label": "Definition",
          "definition": "A join matches rows from two inputs according to a condition, potentially producing several output rows for each input row. INNER keeps matches, while outer joins also retain specified unmatched sides using NULL-extended columns; choose the join based on which entities must appear in the report.",
          "points": [
            {
              "term": "INNER JOIN",
              "text": "Returns matching row combinations only."
            },
            {
              "term": "LEFT JOIN",
              "text": "Keeps every left row, using NULLs for right-side columns when no match exists."
            },
            {
              "term": "RIGHT JOIN",
              "text": "Keeps every right row, using NULLs for missing left-side values."
            },
            {
              "term": "FULL OUTER JOIN",
              "text": "Keeps matched rows and unmatched rows from both sides."
            }
          ],
          "note": "MySQL has no native FULL OUTER JOIN. One emulation combines a LEFT JOIN with unmatched right rows using UNION ALL. A one-to-many match can produce several rows per parent."
        },
        {
          "title": "CROSS vs SELF JOIN",
          "label": "Definition",
          "definition": "CROSS JOIN returns every combination of two inputs, whereas a self join uses the same table in two roles through separate aliases. A self join is not a separate matching algorithm: it can use an inner or outer join condition to express relationships within one table.",
          "example": "Employee e LEFT JOIN Employee m ON m.id = e.manager_id pairs employees with their managers while retaining employees without one."
        },
        {
          "title": "Equi vs non-equi vs natural join",
          "label": "Definition",
          "definition": "An equi join uses equality between matching expressions, while a non-equi join uses a different condition such as a range or inequality. NATURAL JOIN instead infers equality columns from shared names, making its meaning sensitive to schema changes that may be unrelated to the intended relationship.",
          "example": "Joining salary BETWEEN band_min AND band_max is a non-equi range join; joining department IDs is an equi join."
        },
        {
          "title": "Semi vs anti join",
          "label": "Definition",
          "definition": "A semi join selects left rows that have at least one matching right row, while an anti join selects left rows with no match. EXISTS and NOT EXISTS commonly express these ideas without multiplying a left row once for every matching child.",
          "example": "Select customers WHERE EXISTS a matching order to return each qualifying customer once, even when the customer has many orders."
        },
        {
          "title": "ON vs WHERE",
          "label": "Definition",
          "definition": "ON determines which input rows match within a join; WHERE then filters rows produced by that join. The distinction is particularly important for outer joins, because a WHERE condition on a missing right-side value can remove rows that the LEFT JOIN was intended to retain.",
          "points": [
            {
              "text": "Filtering a right-side column in WHERE after LEFT JOIN can remove unmatched rows."
            }
          ],
          "example": "Filtering paid orders in ON retains customers without paid orders; WHERE o.status = 'Paid' removes their NULL-extended rows."
        },
        {
          "title": "Why do joins create duplicates",
          "label": "Explanation",
          "definition": "Joins produce one row for every qualifying combination, so apparent duplicates often represent real one-to-many or many-to-many matches rather than a malfunction. Define the intended output grain and inspect the relationship before removing rows, because DISTINCT cannot repair a wrongly multiplied aggregate.",
          "points": [
            {
              "text": "Verify join keys and aggregate at the intended grain rather than hiding errors with DISTINCT."
            }
          ],
          "example": "One order joined to three order items produces three rows, each repeating the order-level amount."
        },
        {
          "title": "What is a subquery",
          "label": "Definition",
          "definition": "A subquery is a SELECT expression nested inside another SQL statement to supply a value, a set or an intermediate relation. Its allowed result shape depends on where it appears: a scalar context expects one column and at most one row, while EXISTS tests only whether a row exists.",
          "points": [
            {
              "text": "Scalar returns at most one row and one column; multi-row returns multiple rows; derived tables appear in FROM."
            }
          ],
          "example": "salary > (SELECT AVG(salary) FROM Employee) compares each salary with one scalar aggregate result."
        },
        {
          "title": "Correlated vs non-correlated subquery",
          "label": "Definition",
          "definition": "A correlated subquery refers to values from its enclosing query, so its logical meaning depends on the current outer row. A non-correlated subquery is independent of that row; the optimizer may transform either form, so correlation alone does not determine the physical execution count or performance.",
          "points": [
            {
              "text": "Optimizers may rewrite either into joins."
            }
          ],
          "example": "Compare an employee's salary with AVG(salary) filtered to that employee's dept_id to express a per-department comparison."
        },
        {
          "title": "EXISTS vs IN",
          "label": "Definition",
          "definition": "EXISTS asks whether a subquery produces at least one row, while IN compares a value with the members of a supplied set. They can express similar membership questions but differ in shape and NULL behavior; performance depends on the engine, indexes and generated plan.",
          "points": [
            {
              "text": "Performance depends on optimizer and indexes."
            },
            {
              "text": "NOT IN can return UNKNOWN if the subquery contains NULL; NOT EXISTS is often safer."
            }
          ],
          "example": "NOT IN can exclude an otherwise unmatched value when the subquery contains NULL; a correctly correlated NOT EXISTS avoids that membership trap."
        },
        {
          "title": "ANY vs ALL",
          "label": "Definition",
          "definition": "ANY and ALL compare a value with a set of values by requiring at least one comparison or every comparison to succeed. NULLs and empty sets matter: ALL over an empty set is true, while ANY over an empty set is false, subject to the full expression's SQL semantics.",
          "example": "salary > ALL (a set of department salaries) asks whether the salary exceeds every value; one unknown comparison can affect the result."
        },
        {
          "title": "UNION vs UNION ALL",
          "label": "Definition",
          "definition": "UNION combines compatible query results and removes duplicate result rows, whereas UNION ALL appends them without deduplication. Both require matching column counts and compatible types; choose based on whether repetitions are meaningful, not merely because one spelling tends to cost less.",
          "points": [
            {
              "text": "Inputs need equal column counts and compatible types."
            }
          ],
          "example": "Combining monthly event tables usually needs UNION ALL so identical-looking events from different sources are not silently removed."
        },
        {
          "title": "INTERSECT vs EXCEPT",
          "label": "Definition",
          "definition": "INTERSECT returns result rows present in both inputs, while EXCEPT returns rows from the first input that are absent from the second. These set operations compare complete projected rows; support and duplicate-preserving variants vary by database and version.",
          "points": [
            {
              "text": "MySQL supports these from 8.0.31; older versions use EXISTS/NOT EXISTS."
            },
            {
              "text": "Oracle traditionally uses MINUS for difference."
            }
          ],
          "example": "Selecting customer IDs from buyers EXCEPT refunded customers expresses left-side IDs that have no equal ID in the second result."
        },
        {
          "title": "JOIN vs UNION",
          "label": "Definition",
          "definition": "JOIN combines related input rows and makes their columns available together, while UNION stacks compatible result rows into one result shape. A join can multiply rows through matching combinations; a union does not match business keys unless that logic is already present in its component queries.",
          "example": "Join Customer to Orders to attach names; union two compatible customer lists to combine their rows."
        },
        {
          "title": "How do you avoid overcounting after a join",
          "label": "Explanation",
          "definition": "Avoid join overcounting by keeping each measure at its natural grain before combining it with lower-grain data. Identify whether an amount belongs to an order or a line, and aggregate child rows separately when needed so one parent value is not added repeatedly.",
          "points": [
            {
              "text": "Joining Orders to OrderItems repeats the order amount for every item, so summing Orders.amount afterward overcounts orders with multiple lines."
            },
            {
              "text": "Aggregate the items per order first, or aggregate the order table before introducing the many-side rows."
            }
          ],
          "example": "SUM(Orders.amount) after joining order items counts a three-line order total three times; aggregate orders before that join or use line revenue instead."
        },
        {
          "title": "How do you keep parents with no matching children",
          "label": "Explanation",
          "definition": "To include parents with no qualifying children, start from the parent table and use a LEFT JOIN with the child qualification in the matching condition. Aggregate a non-NULL child identifier rather than COUNT(*), because each unmatched parent still contributes one NULL-extended result row.",
          "points": [
            {
              "text": "Count the child's non-NULL primary key, not COUNT(*), because the unmatched parent still contributes a NULL-extended row."
            },
            {
              "text": "Put optional child restrictions in ON if parents without qualifying children must remain."
            }
          ],
          "example": "COUNT(o.id) gives zero orders for a customer without a matching order; COUNT(*) would count the retained customer row as one."
        },
        {
          "title": "Why can NOT IN fail when the subquery returns NULL",
          "label": "Explanation",
          "definition": "NOT IN is evaluated through comparisons with every candidate member, and a NULL member can leave a nonmatching membership result UNKNOWN. Negating UNKNOWN still yields UNKNOWN, which WHERE removes; remove NULLs deliberately or express absence using a correctly correlated NOT EXISTS.",
          "points": [
            {
              "text": "NOT UNKNOWN is still UNKNOWN, and WHERE removes it."
            },
            {
              "text": "A correlated NOT EXISTS expresses the absence of a matching row without this NULL-membership trap."
            }
          ],
          "example": "5 NOT IN (1, NULL) is not TRUE, even though 5 is visibly different from the known value 1."
        },
        {
          "title": "How do WHERE and HAVING work together",
          "label": "Explanation",
          "definition": "WHERE and HAVING work together by applying record-level rules before aggregation and summary-level rules afterward. A report can first keep paid orders and then retain customers whose total paid amount crosses a threshold; moving either rule changes what is included or when it is evaluated.",
          "points": [
            {
              "text": "GROUP BY customer_id forms one group per customer, then HAVING SUM(amount) > 1000 retains only customers whose paid total exceeds 1000."
            },
            {
              "text": "Filtering earlier can reduce work, but moving an aggregate condition into WHERE changes or invalidates the query."
            }
          ],
          "example": "WHERE status = 'Paid' followed by GROUP BY customer_id HAVING SUM(amount) > 1000 returns qualifying paid-order totals."
        }
      ]
    },
    {
      "id": 9,
      "title": "Windows, CTEs, views and stored programs",
      "examples": [
        {
          "title": "Rank before filtering",
          "explanation": "The CTE computes salary levels within each department. Filtering outside it keeps the top two distinct levels, including everyone tied at those levels. Missing salaries are excluded explicitly.",
          "sql": "WITH ranked AS (\n  SELECT id, name, dept_id, salary,\n    DENSE_RANK() OVER (\n      PARTITION BY dept_id ORDER BY salary DESC\n    ) AS salary_rank\n  FROM Employee\n  WHERE salary IS NOT NULL\n)\nSELECT * FROM ranked\nWHERE salary_rank <= 2\nORDER BY dept_id, salary_rank, id;",
          "dialect": "SQLite · Playground"
        }
      ],
      "topics": [
        {
          "title": "Window function vs GROUP BY",
          "label": "Definition",
          "definition": "A window function calculates across a related set of rows while retaining each individual row in the result. GROUP BY instead combines rows into one result per group; the distinction lets window calculations attach comparisons, rankings or totals without losing the underlying detail.",
          "points": [
            {
              "text": "GROUP BY collapses rows into groups."
            }
          ],
          "example": "Show every employee with both their salary and AVG(salary) OVER (PARTITION BY dept_id), rather than reducing each department to one average row."
        },
        {
          "title": "OVER and PARTITION BY",
          "label": "Definition",
          "definition": "OVER specifies the window context of a calculation, PARTITION BY divides input rows into independent groups, and ORDER BY inside OVER defines their calculation sequence or peers. A frame can further restrict which rows an aggregate window sees for each current row.",
          "example": "SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date, id ROWS UNBOUNDED PRECEDING) computes a customer running total."
        },
        {
          "title": "ROW_NUMBER vs RANK vs DENSE_RANK",
          "label": "Definition",
          "definition": "Ranking functions assign positions within an ordered partition, with different definitions of ties. ROW_NUMBER counts individual rows, RANK leaves gaps after tied positions, and DENSE_RANK counts distinct ordering levels; the choice determines whether a top-N result contains a fixed number of rows or tied levels.",
          "points": [
            {
              "term": "ROW_NUMBER",
              "text": "Assigns a different sequential number to each row. Add a unique tie-breaker for deterministic ordering.",
              "example": "Scores 100, 100, 90 receive row numbers 1, 2, 3."
            },
            {
              "term": "RANK",
              "text": "Gives equal ordering values the same rank, then leaves a gap after ties.",
              "example": "Scores 100, 100, 90 receive ranks 1, 1, 3."
            },
            {
              "term": "DENSE_RANK",
              "text": "Gives ties the same rank without leaving gaps.",
              "example": "Scores 100, 100, 90 receive ranks 1, 1, 2."
            }
          ],
          "note": "Adding a unique ID to the window ORDER BY for RANK or DENSE_RANK breaks salary ties. Use it for ROW_NUMBER when you want a fixed number of individual rows."
        },
        {
          "title": "LEAD and LAG",
          "label": "Definition",
          "definition": "LAG and LEAD return a value from an earlier or later row within an ordered partition without collapsing the detail rows. Their meaning depends on the partition, ordering and offset; they describe adjacent rows in that order rather than necessarily adjacent calendar dates.",
          "points": [
            {
              "term": "LAG",
              "text": "Reads a value from a previous row; the default offset is one."
            },
            {
              "term": "LEAD",
              "text": "Reads a value from a following row; the default offset is one."
            },
            {
              "term": "Ordering",
              "text": "Choose the partition and a deterministic ordering key. Missing adjacent rows return NULL unless a default is supplied."
            }
          ]
        },
        {
          "title": "FIRST_VALUE, LAST_VALUE and NTILE",
          "label": "Definition",
          "definition": "FIRST_VALUE and LAST_VALUE return values from the first and last rows of the current window frame, while NTILE divides an ordered partition into approximately equal-sized buckets. Frame boundaries are crucial because the default frame may end at the current row or peer group rather than the partition's final row.",
          "points": [
            {
              "text": "LAST_VALUE often needs an explicit full-partition frame."
            }
          ],
          "example": "LAST_VALUE across the full partition may need ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING."
        },
        {
          "title": "ROWS vs RANGE",
          "label": "Definition",
          "definition": "ROWS defines a window frame using physical row offsets in the window order, whereas RANGE uses ordering values and their peers. Equal ordering values can therefore contribute together under RANGE, while an explicitly ordered ROWS frame can advance one row at a time.",
          "points": [
            {
              "text": "Explicit ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW gives a row-by-row running total."
            }
          ],
          "example": "For two sales on the same date, a date-based peer frame may give both the same cumulative total; ROWS with date and ID advances deterministically."
        },
        {
          "title": "What is a CTE",
          "label": "Definition",
          "definition": "A Common Table Expression (CTE) is a named query expression introduced with WITH and available to the statement that follows it. It helps break a complex query into understandable stages, but does not inherently create persistent data, a reusable session table or a guaranteed materialized cache.",
          "points": [
            {
              "text": "It improves readability; it is not necessarily materialized."
            }
          ],
          "example": "Name a salary-ranking stage in WITH ranked AS (...) and then filter its computed ranks in the outer SELECT."
        },
        {
          "title": "Recursive CTE",
          "label": "Definition",
          "definition": "A recursive CTE combines a starting result called the anchor with a recursive query that consumes earlier results to produce another level. It models repeated expansion such as hierarchy traversal, and must eventually produce no new work or meet an explicit stopping rule.",
          "points": [
            {
              "text": "Useful for hierarchies."
            }
          ],
          "example": "Start with a manager and repeatedly find employees whose manager_id matches the IDs found at the previous level."
        },
        {
          "title": "CTE vs subquery vs temporary table",
          "label": "Definition",
          "definition": "CTEs, subqueries and temporary tables all organize intermediate work, but differ in naming, lifetime and physical storage. A CTE names an expression within one statement, a subquery nests it inline, and a temporary table stores intermediate rows with a longer engine-defined scope and optional indexes.",
          "points": [
            {
              "term": "CTE",
              "text": "A named expression defined with WITH and scoped to one statement. It is not necessarily materialized."
            },
            {
              "term": "Subquery",
              "text": "A query nested inside another query; can return a scalar, a row set or a derived table."
            },
            {
              "term": "Temporary table",
              "text": "An explicitly created intermediate table with engine-dependent temporary scope, often the current session. It can be indexed and reused across statements."
            }
          ]
        },
        {
          "title": "View vs table",
          "label": "Definition",
          "definition": "A table stores rows as database data, whereas an ordinary view stores a query definition that presents rows derived from underlying objects. The view is generally evaluated when queried, so its displayed data can change with the base tables without refreshing a stored result set.",
          "points": [
            {
              "text": "Simple views may be updatable; aggregate views generally are not."
            }
          ],
          "example": "A view selecting employees in department 1 shows newly committed qualifying employees when queried under the applicable isolation rules."
        },
        {
          "title": "Materialized view",
          "label": "Definition",
          "definition": "A materialized view stores the result of a query physically so later reads can reuse precomputed data. Because base tables can change afterward, the system needs a refresh or maintenance strategy, creating a tradeoff between read speed, update cost and result freshness.",
          "points": [
            {
              "text": "MySQL has no native materialized view; use a maintained summary table."
            }
          ],
          "example": "A stored monthly-sales summary can answer reports quickly but may lag behind new orders until refreshed."
        },
        {
          "title": "Stored procedure vs function",
          "label": "Definition",
          "definition": "A stored procedure is a database program called to perform an operation, while a stored function returns a value usable in an expression under its engine's restrictions. Their side effects, transaction capabilities and result shapes differ across databases, so they are not interchangeable syntax for the same object.",
          "points": [
            {
              "text": "A stored function returns a value and can be used in expressions, subject to restrictions."
            }
          ],
          "example": "A procedure might process an order through CALL; a function might calculate a value used in a SELECT expression."
        },
        {
          "title": "Trigger",
          "label": "Definition",
          "definition": "A trigger is a database-defined action that runs automatically when a specified data-change event occurs. It can enforce certain rules or record audit data, but its hidden execution and interaction with other writes can complicate reasoning; timing and row-versus-statement behavior depend on the engine.",
          "points": [
            {
              "text": "BEFORE can validate/modify incoming values; AFTER can audit completed row changes."
            },
            {
              "text": "MySQL triggers are row-level."
            }
          ],
          "example": "An AFTER UPDATE trigger can record an employee's old and new salary in an audit table within the transaction."
        },
        {
          "title": "Cursor vs set-based operations",
          "label": "Definition",
          "definition": "A cursor exposes query results for procedural row-by-row processing, while set-based SQL describes an operation over all qualifying rows together. Set operations often let the optimizer choose efficient execution, whereas cursors can be useful for genuinely sequential requirements but introduce per-row control and overhead.",
          "example": "Updating all eligible salaries in one UPDATE is usually clearer than opening a cursor and issuing one UPDATE per employee."
        },
        {
          "title": "Dynamic SQL and exception handling",
          "label": "Definition",
          "definition": "Dynamic SQL constructs statement structure at runtime, while exception handling defines how procedural code responds to execution conditions or failures. Bound values and allowed identifiers protect dynamic construction; error handlers must also preserve transaction correctness instead of swallowing a failure and committing partial work.",
          "points": [
            {
              "text": "MySQL DECLARE HANDLER handles stored-program conditions."
            }
          ],
          "example": "A MySQL DECLARE HANDLER can react to an SQL condition, but the surrounding procedure must still choose rollback, propagation or recovery deliberately."
        },
        {
          "title": "UPSERT and MERGE",
          "label": "Definition",
          "definition": "UPSERT combines insertion with an engine-specific action when a uniqueness conflict occurs, while MERGE matches a source with a target for conditional changes. They address related synchronization needs but differ in syntax, matching rules and supported operations; a prior SELECT followed by INSERT can introduce races.",
          "points": [
            {
              "text": "MySQL uses INSERT ..."
            },
            {
              "text": "ON DUPLICATE KEY UPDATE."
            },
            {
              "text": "MERGE is a standard-style conditional insert/update/delete statement not natively supported by MySQL."
            }
          ],
          "example": "MySQL uses ON DUPLICATE KEY UPDATE; SQLite uses an ON CONFLICT clause for its corresponding insert-or-update form."
        },
        {
          "title": "Pivot, unpivot and string aggregation",
          "label": "Definition",
          "definition": "Pivoting converts category values into result columns, unpivoting turns separate columns into category rows, and string aggregation combines several row values into one string. These change the result shape in different ways and require deliberate grouping, duplicate and ordering rules.",
          "points": [
            {
              "text": "GROUP_CONCAT combines strings in MySQL."
            }
          ],
          "example": "SUM(CASE WHEN status = 'Paid' THEN amount ELSE 0 END) creates a paid-amount pivot column per customer."
        },
        {
          "title": "JSON and hierarchical queries",
          "label": "Definition",
          "definition": "JSON queries access structured fields stored within document values, hierarchy queries traverse parent-child relationships, and gaps-and-islands queries identify breaks or consecutive runs in ordered data. These are different patterns, so choose JSON operators, recursion or windows according to the actual relationship and output needed.",
          "points": [
            {
              "text": "Gaps and islands identify missing or consecutive runs using window functions."
            }
          ],
          "example": "A recursive CTE lists descendants, while a window comparison can detect missing dates between consecutive activity rows."
        },
        {
          "title": "Logical SQL execution order",
          "label": "Definition",
          "definition": "Logical SQL processing order explains which rows and expressions are available at each conceptual stage of a query. It helps explain alias and window-filter restrictions, while the physical optimizer may reorder equivalent work to execute the same semantics more efficiently.",
          "steps": [
            "FROM / JOIN / ON: construct and match the input rows.",
            "WHERE: filter individual rows before aggregation.",
            "GROUP BY: form groups for aggregate calculations.",
            "HAVING: filter the grouped results.",
            "Window calculations: compute values across the remaining related rows.",
            "SELECT: produce the requested result expressions.",
            "DISTINCT: remove duplicate result rows when requested.",
            "ORDER BY: sort the result.",
            "LIMIT / OFFSET: return the requested slice."
          ],
          "note": "Filter a computed window rank in an outer query or CTE result because WHERE at the same level runs before the window calculation."
        },
        {
          "title": "Prepared statement vs parameterized query",
          "label": "Definition",
          "definition": "A parameterized query separates values from SQL structure; a prepared statement is a statement prepared for execution with values bound through the database API or SQL interface. Preparation may support reuse, but security comes from preserving the structure-value separation rather than merely calling something prepared.",
          "example": "Bind a user ID through the driver instead of concatenating it into a string, even when the statement is used only once."
        },
        {
          "title": "How do you return the top two salary levels per department",
          "label": "Explanation",
          "definition": "To return the top two distinct salary levels per department, compute DENSE_RANK over each department ordered by salary and filter that rank in an outer query. Equal salaries share a level, so the result may contain more than two employees; use ROW_NUMBER for a fixed row count instead.",
          "points": [
            {
              "text": "Ties share a rank, so a department can return more than two employees."
            },
            {
              "text": "Use ROW_NUMBER with a unique tie-breaker instead when the requirement is at most two employees."
            }
          ],
          "example": "Salaries 90000, 90000 and 80000 all qualify for the top two salary levels."
        },
        {
          "title": "Why does a window's ORDER BY not sort the final output",
          "label": "Explanation",
          "definition": "The ORDER BY inside OVER controls a window calculation's sequence, not the final result presentation. A query needs an outer ORDER BY when the displayed row order matters, even if its window function internally requires rows to be considered in a particular sequence.",
          "points": [
            {
              "text": "The result still needs an outer ORDER BY for presentation."
            },
            {
              "text": "For a running total, specify ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW and a stable ordering key."
            }
          ],
          "example": "LAG(salary) OVER (ORDER BY hire_date, id) defines the previous employee by hire order; an outer ORDER BY name can still display names alphabetically."
        },
        {
          "title": "How do you make a recursive query terminate",
          "label": "Explanation",
          "definition": "A recursive query must have a termination condition that eventually prevents another expansion. Valid tree data naturally reaches leaves, but cyclic or unexpectedly connected data can revisit nodes indefinitely, so traversal may need visited-node checks, duplicate control or an explicit depth limit.",
          "points": [
            {
              "text": "Cyclic data can keep recursion going, so use cycle detection or an explicit depth bound where needed."
            },
            {
              "text": "A depth limit is a safeguard; it may also truncate a legitimate deep hierarchy."
            }
          ],
          "example": "If employee A reports to B and B reports to A, naive recursive traversal can keep finding the same two employees."
        },
        {
          "title": "Which advanced features can you try here",
          "label": "Explanation",
          "definition": "SQLite supports many advanced query features, including CTEs, windows and views, and also has its own trigger syntax. It does not provide MySQL's stored-procedure environment or CALL, so the playground can demonstrate query concepts but cannot execute every administrative or procedural example in the theory.",
          "points": [
            {
              "text": "An ordinary view normally reads current underlying data when queried."
            },
            {
              "text": "A CTE makes a statement clearer but does not inherently cache results or guarantee a faster plan."
            }
          ],
          "example": "Try a ranked CTE in the browser; use a MySQL environment for MySQL procedure and handler exercises."
        }
      ]
    },
    {
      "id": 10,
      "title": "SQL coding practice: reference schema",
      "examples": [
        {
          "title": "Preview order lines and their grain",
          "explanation": "Each returned row is an order-item line. Line revenue is quantity multiplied by unit price; order_total may repeat when an order contains multiple lines.",
          "sql": "SELECT o.id AS order_id, c.name AS customer, p.name AS product,\n  oi.qty * oi.unit_price AS line_revenue, o.amount AS order_total\nFROM Orders AS o\nJOIN Customer AS c ON c.id = o.customer_id\nJOIN OrderItems AS oi ON oi.order_id = o.id\nJOIN Product AS p ON p.id = oi.product_id\nORDER BY o.id, p.id;",
          "dialect": "SQLite · Playground"
        }
      ],
      "topics": [
        {
          "title": "Assumed tables",
          "label": "Definition",
          "definition": "The sample schema defines the tables and columns available to the browser's SQLite exercises, including employees, departments, customers, orders and order lines. Knowing both the column names and each table's row meaning is essential before writing joins or aggregates; MySQL theory does not change the browser's actual engine.",
          "points": [
            {
              "term": "Employee",
              "text": "Employee(id, name, email, dept_id, salary, manager_id, hire_date): one employee per row."
            },
            {
              "term": "Department",
              "text": "Department(id, name): one department per row."
            },
            {
              "term": "Customer",
              "text": "Customer(id, name): one customer per row."
            },
            {
              "term": "Orders",
              "text": "Orders(id, customer_id, order_date, amount, status): one order; amount is its total."
            },
            {
              "term": "Product",
              "text": "Product(id, name, category_id): one product per row."
            },
            {
              "term": "OrderItems",
              "text": "OrderItems(order_id, product_id, qty, unit_price): order lines; qty * unit_price gives line revenue."
            },
            {
              "term": "Login",
              "text": "Login(user_id, login_date): login events; several events can occur on the same day."
            },
            {
              "term": "Numbers",
              "text": "Numbers(n): numeric values for sequence and gap exercises."
            },
            {
              "term": "Booking",
              "text": "Booking(id, start_date, end_date): intervals for overlap exercises."
            },
            {
              "term": "Transactions",
              "text": "Transactions(id, customer_id, txn_date, amount, status): financial transaction records."
            }
          ],
          "note": "Inspect the actual seed data before assuming uniqueness, NULL behavior or a relationship. SQLite date values and type rules differ from MySQL."
        },
        {
          "title": "Which SQL dialect does the browser actually execute",
          "label": "Explanation",
          "definition": "The browser executes SQL using SQLite compiled to WebAssembly through SQL.js, with sample data held in memory. This enables local practice without a database server, but syntax, types and administrative capabilities follow SQLite rather than MySQL, even when the underlying relational concept is shared.",
          "points": [
            {
              "text": "The general study notes also discuss MySQL, so function syntax and administrative features can differ."
            },
            {
              "text": "Practice reference solutions are already adapted to SQLite."
            },
            {
              "text": "All examples labeled SQLite here use the loaded sample schema."
            }
          ],
          "example": "A MySQL date function may need a SQLite date() or strftime() expression before it can run in Playground."
        },
        {
          "title": "How are the main sample tables connected",
          "label": "Explanation",
          "definition": "The main tables connect through identifying values: employee department and manager references, customer references on orders, and order/product references on order items. Understanding these paths helps select correct join conditions and predicts whether one input row can match several rows on the other side.",
          "points": [
            {
              "text": "Orders.customer_id joins Customer.id."
            },
            {
              "text": "OrderItems connects Orders to Product through order_id and product_id."
            },
            {
              "text": "Join on identifiers, rather than names that may be duplicated or edited."
            }
          ],
          "example": "Orders joins OrderItems through Orders.id = OrderItems.order_id, giving one result row per matched line rather than per order."
        },
        {
          "title": "What does one row mean in each table",
          "label": "Definition",
          "definition": "A table's grain is the meaning of one row, such as one order, one order line or one login event. Grain determines which rows to count and which measures can be summed without duplication; similarly named date or amount columns do not guarantee the same reporting meaning.",
          "points": [
            {
              "text": "Login represents an event, so multiple rows on the same day do not necessarily mean multiple active days."
            },
            {
              "text": "Decide whether the result needs events, distinct dates, orders or customers before counting."
            }
          ],
          "example": "Counting Login rows measures events; counting distinct login dates measures active days, which can be fewer."
        },
        {
          "title": "How should you experiment safely in the browser",
          "label": "Explanation",
          "definition": "Experiment by inspecting the seeded tables, testing one query at a time and using Reset database when an in-memory change should be discarded. Playground mutations are separate from saved learning progress, while Check answer evaluates against fresh sample data rather than trusting the current edited database.",
          "points": [
            {
              "text": "Playground changes affect its current in-memory database; Reset database restores the seed data."
            },
            {
              "text": "Check answer evaluates against fresh data."
            },
            {
              "text": "Learning progress is stored separately in this browser's local storage, not in a server account."
            }
          ],
          "example": "Updating a salary in Playground changes that in-memory session, but resetting restores the seed and does not unmark completed study chapters."
        }
      ]
    },
    {
      "id": 19,
      "title": "Final revision: common interview traps",
      "examples": [
        {
          "title": "Compare counting rules",
          "explanation": "COUNT(*) includes every employee, COUNT(salary) counts known salaries, and COUNT(DISTINCT salary) counts distinct known values. Repeated salaries and NULLs explain the differences.",
          "sql": "SELECT COUNT(*) AS employee_rows,\n  COUNT(salary) AS known_salaries,\n  COUNT(DISTINCT salary) AS distinct_salaries\nFROM Employee;",
          "dialect": "SQLite · Playground"
        }
      ],
      "topics": [
        {
          "title": "Can a primary key contain NULL",
          "label": "Explanation",
          "definition": "In relational design a primary key identifies every row with a unique non-NULL value or combination of values. Be precise about implementation exceptions: SQLite historically allows NULLs in some ordinary rowid-table primary-key declarations, while INTEGER PRIMARY KEY, WITHOUT ROWID and STRICT tables have stronger behavior.",
          "points": [
            {
              "text": "A UNIQUE constraint may permit NULL depending on the database."
            }
          ],
          "example": "Do not assume a SQLite TEXT PRIMARY KEY declaration alone is identical to a MySQL primary key; use explicit NOT NULL where appropriate."
        },
        {
          "title": "Does GROUP BY sort output",
          "label": "Explanation",
          "definition": "GROUP BY defines which rows contribute to each aggregate result, not the order in which those results are displayed. Any apparently sorted grouping output can change with the chosen plan, so a report requiring a particular sequence must state that sequence with ORDER BY.",
          "points": [
            {
              "text": "Use ORDER BY explicitly."
            }
          ],
          "example": "GROUP BY dept_id ORDER BY employee_count DESC sorts grouped counts by their value rather than assuming department order."
        },
        {
          "title": "Does COUNT(*) ignore NULL",
          "label": "Explanation",
          "definition": "COUNT(*) counts input rows regardless of whether individual columns contain NULL, while COUNT(expression) counts only rows where that expression is not NULL. The distinction becomes especially important after an outer join, which can retain a parent as a NULL-extended row even without a child.",
          "points": [
            {
              "text": "It counts rows; COUNT(column) ignores NULL values."
            }
          ],
          "example": "For salaries 100, NULL and 200, COUNT(*) is 3 and COUNT(salary) is 2."
        },
        {
          "title": "Can WHERE contain aggregate functions",
          "label": "Explanation",
          "definition": "An aggregate cannot normally be evaluated in WHERE at the same query level because WHERE selects input rows before that level forms groups. Use HAVING for a group condition or compute the aggregate in a subquery and compare its result in the outer query.",
          "points": [
            {
              "text": "Use HAVING or a subquery."
            }
          ],
          "example": "Filter departments with HAVING AVG(salary) > 60000, not WHERE AVG(salary) > 60000 in the same grouped SELECT."
        },
        {
          "title": "Can a window function appear in WHERE",
          "label": "Explanation",
          "definition": "A window function is computed after WHERE at the same query level in MySQL and SQLite, so WHERE cannot directly filter its newly calculated value. Put the window expression in a CTE or derived table, then apply the rank condition in the outer SELECT.",
          "points": [
            {
              "text": "Compute it in a CTE or derived table and filter outside."
            }
          ],
          "example": "Compute ROW_NUMBER() AS rn in a CTE and use SELECT ... FROM ranked WHERE rn <= 2."
        },
        {
          "title": "Does LIMIT guarantee a consistent result",
          "label": "Explanation",
          "definition": "LIMIT alone restricts how many rows are returned without guaranteeing which tied or unordered rows are selected. A deterministic result requires an explicit ordering that distinguishes all competing rows, and repeated pagination can still be affected by concurrent data changes unless the consistency strategy also addresses them.",
          "example": "ORDER BY salary DESC, id ASC LIMIT 10 breaks salary ties using a unique ID."
        },
        {
          "title": "Can indexes slow down a database",
          "label": "Explanation",
          "definition": "Indexes can slow writes because each affected index must stay consistent with inserted, deleted or updated rows. They also consume storage and cache space, so evaluate their benefit across the actual workload rather than assuming that more indexes always improve database performance.",
          "points": [
            {
              "text": "Inserts, updates and deletes must maintain indexes, and indexes consume storage."
            }
          ],
          "example": "A rarely used index on a frequently changed column can add update cost without saving enough query work."
        },
        {
          "title": "Can TRUNCATE be rolled back",
          "label": "Explanation",
          "definition": "Whether TRUNCATE can be rolled back depends on the database rather than on its name alone. MySQL treats it as a DDL operation that causes an implicit commit, PostgreSQL supports transactional TRUNCATE, and SQLite does not implement the statement, so advice must specify the engine.",
          "points": [
            {
              "text": "Always specify the engine."
            }
          ],
          "example": "Do not test MySQL rollback assumptions by substituting SQLite DELETE and treating the result as evidence about TRUNCATE."
        },
        {
          "title": "Is a foreign key automatically indexed",
          "label": "Explanation",
          "definition": "Automatic indexing of foreign keys is implementation-specific, so defining a relationship does not provide the same indexing behavior everywhere. InnoDB requires a suitable referencing index and creates one if needed, while other systems may leave referencing-column indexing to the schema designer.",
          "points": [
            {
              "text": "Other engines may not."
            }
          ],
          "example": "PostgreSQL does not automatically create an index on referencing columns merely because a foreign key is declared."
        },
        {
          "title": "Does a view store data",
          "label": "Explanation",
          "definition": "An ordinary view stores the definition of a query rather than a separate persistent copy of its result rows. Querying it derives results from its underlying objects under the applicable transaction rules; a materialized view is a different object that stores results and needs maintenance or refresh.",
          "points": [
            {
              "text": "A materialized view stores results."
            }
          ],
          "example": "A view of current employees reflects underlying qualifying rows, while a refreshed monthly summary can remain unchanged until its next refresh."
        },
        {
          "title": "Is NULL equal to NULL",
          "label": "Explanation",
          "definition": "Ordinary equality involving NULL yields UNKNOWN, so NULL = NULL is not a true equality test for missing values. Use IS NULL to test missingness or an engine-supported null-safe comparison when two nullable expressions should count as equal when both are missing.",
          "points": [
            {
              "text": "MySQL's null-safe equality operator <=> can compare NULLs."
            }
          ],
          "example": "MySQL provides <=> for null-safe equality; SQLite supports IS for a corresponding comparison use case."
        },
        {
          "title": "How do you explain a SQL solution in an interview",
          "label": "Explanation",
          "definition": "Explain a SQL solution by identifying what each output row means and then showing how the query preserves that meaning. Clarify edge cases before choosing joins, grouping or ranking, and discuss performance only after the result logic is correct and the assumptions are explicit.",
          "steps": [
            "State the output grain: one row per employee, order, customer or group.",
            "Clarify ties, NULLs, zero-activity rows and date boundaries.",
            "Choose the source tables, join conditions and row filters.",
            "Aggregate, rank or compare rows as required.",
            "Apply a deterministic final order and any row limit.",
            "Check edge cases, then propose indexes and verify the execution plan."
          ]
        },
        {
          "title": "How do you test a query beyond the happy path",
          "label": "Explanation",
          "definition": "Testing beyond the happy path means considering inputs that challenge a query's assumptions rather than checking only the provided sample result. Empty inputs, duplicates, ties, NULLs, absent relationships and boundary dates reveal common errors in grouping, ranking, joins and time filters.",
          "points": [
            {
              "text": "For top-N questions, distinguish N rows from N distinct values."
            },
            {
              "text": "For date questions, check boundaries and multiple events on the same day."
            },
            {
              "text": "Passing the sample output is useful evidence, but does not prove correctness for all datasets."
            }
          ],
          "example": "A top-two-salary query should be checked with several employees tied at the highest salary and with fewer than two distinct salaries."
        },
        {
          "title": "Why can DISTINCT hide a join mistake",
          "label": "Explanation",
          "definition": "DISTINCT removes equal projected result rows, so it can hide row multiplication caused by an incorrect or unintended join. It does not recover the intended relationships or fix aggregates already computed from repeated amounts; establish the correct grain before deciding whether deduplication belongs in the requirement.",
          "points": [
            {
              "text": "It can conceal an unintended many-to-many match and cannot repair an inflated SUM."
            },
            {
              "text": "Verify the join keys and output grain before deciding whether deduplication is part of the actual requirement."
            }
          ],
          "example": "Removing duplicate customer names does not prove that customers were joined to the correct orders."
        },
        {
          "title": "What should you clarify before solving a reporting question",
          "label": "Definition",
          "definition": "Clarify a reporting requirement by defining inclusion, counting and ordering rules before writing SQL. Decide whether zero-activity entities appear, which time boundaries and time zones apply, how NULLs behave and whether ties expand top-N results, because each choice changes the correct query shape.",
          "points": [
            {
              "text": "These decisions determine the join type, aggregate expression, ranking function and date boundaries."
            }
          ],
          "example": "'Top two customers' might mean exactly two rows or every customer at either of the top two revenue levels."
        },
        {
          "title": "How do you explain performance without guessing",
          "label": "Explanation",
          "definition": "Discuss performance as a hypothesis supported by the query plan and realistic measurements, not as a universal claim about a syntax pattern. Identify expensive access paths, propose indexes matching the filters and joins, and compare the changed plan under representative data and workload conditions.",
          "points": [
            {
              "text": "Avoid promising that a join, subquery or CTE is always fastest; optimizers can transform logically different SQL into similar plans."
            }
          ],
          "example": "A CTE is not automatically faster than a subquery; the optimizer may generate the same plan for both."
        }
      ]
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
