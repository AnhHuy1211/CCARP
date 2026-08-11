// questions.js — All 164 unique questions
// To add/edit questions: modify this file only.
// Format: { id, section, text, type ("single"|"multi"), options:[], correct:[], explanation:"" }

const QUESTIONS = [
  {
    "id": 1,
    "section": "Localization",
    "text": "Which two types of text do you localize by manually updating the translation package? (Choose two.)",
    "type": "multi",
    "options": [
      "Phrases with dynamic values",
      "Case status values",
      "Date and time fields",
      "Step instructions in Paragraph Rules"
    ],
    "correct": [0, 3],
    "explanation": "Phrases with dynamic values and step instructions in Paragraph Rules require manual updates in the translation package for proper localization."
  },
  {
    "id": 2,
    "section": "Reporting",
    "text": "When configuring a table-based Insight, which of the following actions can users perform to customize the data display?",
    "type": "single",
    "options": [
      "Create new data fields for use by the Insight.",
      "Modify the underlying database schema to optimize data retrieval performance.",
      "Filter, sort, and group the data to display only essential information.",
      "Delete records that do not meet specific business criteria."
    ],
    "correct": [2],
    "explanation": "Users can filter, sort, and group data directly in table-based Insights to tailor the view to essential information."
  },
  {
    "id": 3,
    "section": "Application Development",
    "text": "A developer is building a complex Decision Table in Dev Studio. What is the benefit of marking this Rule as a relevant record?",
    "type": "single",
    "options": [
      "It prevents the Decision Table from being modified by other developers.",
      "It allows App Studio users to reference the Decision Table in their configurations.",
      "It makes the Decision Table available for reporting and analytics dashboards.",
      "It improves the performance of the Decision Table at runtime."
    ],
    "correct": [1],
    "explanation": "Marking a rule as a relevant record makes it discoverable and usable for citizen developers configuring applications in App Studio."
  },
  {
    "id": 4,
    "section": "Case Management",
    "text": "How do you update the urgency of an assignment to increase the likelihood that completion of the assignment occurs before the deadline?",
    "type": "single",
    "options": [
      "Decrease the time alloted on the goal interval.",
      "Add an escalation action to the deadline interval.",
      "Apply an urgency adjustment to the deadline interval.",
      "Apply an urgency adjustment to the goal interval."
    ],
    "correct": [3],
    "explanation": "Applying an urgency adjustment during the goal interval increases urgency early on, prompting completion before reaching the deadline."
  },
  {
    "id": 5,
    "section": "Pega GenAI",
    "text": "What is a key benefit of Tool Rules in Pega GenAI implementation?",
    "type": "single",
    "options": [
      "They allow agents to operate independently of business policies.",
      "They restrict users from interacting with agents based on user roles and responsibilities.",
      "They remove the need for human oversight in generative AI systems.",
      "They support governance by controlling agent behavior and helping to provide transparency."
    ],
    "correct": [3],
    "explanation": "Tool Rules facilitate AI governance by defining explicit operational boundaries and transparency for AI agent actions."
  },
  {
    "id": 6,
    "section": "Pega GenAI",
    "text": "You are a low-code developer that is interested in automatically receiving personalized suggestions throughout application development. How do you achieve this outcome in Pega Platform?",
    "type": "single",
    "options": [
      "Install a browser plugin.",
      "Contact the Pega Support Center.",
      "Use Agile Workbench.",
      "Enable Pega GenAI features."
    ],
    "correct": [3],
    "explanation": "Enabling Pega GenAI features equips developers with contextual context-aware assistance and suggestions during design and build tasks."
  },
  {
    "id": 7,
    "section": "DevOps & Deployment",
    "text": "A development team is using Deployment Manager to promote a claims processing application to production. During the deployment process, Deployment Manager detects that three items on the Security Checklist remain incomplete. What happens if the Security Checklist is incomplete in Deployment Manager?",
    "type": "single",
    "options": [
      "Default security settings are automatically applied to complete the checklist.",
      "The application deploys successfully but logs a warning message.",
      "The application cannot advance to the production environment.",
      "The application deploys but operates with restricted functionality until resolved."
    ],
    "correct": [2],
    "explanation": "Deployment Manager enforces security standards by blocking progression to higher environments like production if required checklist items are incomplete."
  },
  {
    "id": 8,
    "section": "Data & Class Architecture",
    "text": "Drag the class type on the left to the matching rule description on the right.",
    "type": "match",
    "pairs": [
      {
        "left": "Data",
        "right": "The rules that describe the data types in the application."
      },
      {
        "left": "Work",
        "right": "The rules that describe how to process cases."
      },
      {
        "left": "Integration",
        "right": "The rules that describe how the application interacts with other systems."
      }
    ]
  },
  {
    "id": 9,
    "section": "Data Management",
    "text": "A developer needs to relate a Case Type to a Data Object that stores emergency contact information entered by the user. Which Field Type is most appropriate?",
    "type": "single",
    "options": [
      "Embedded Data",
      "Case Reference",
      "Data Reference",
      "Text (paragraph)"
    ],
    "correct": [0],
    "explanation": "Embedded Data is suitable for data entered directly into the case context that does not need to be stored separately or referenced independently across cases."
  },
  {
    "id": 10,
    "section": "Localization",
    "text": "What is a Language Pack in the context of localization in Pega Platform?",
    "type": "single",
    "options": [
      "A template for creating an application in a distinct language.",
      "A collection of language-specific Rulesets to support localization.",
      "A set of international coding standards for application development.",
      "A tool for testing application performance in different regions."
    ],
    "correct": [1],
    "explanation": "A Language Pack consists of pre-translated rulesets containing localized text for out-of-the-box Pega UI components."
  },
  {
    "id": 11,
    "section": "Pega GenAI",
    "text": "What is the primary purpose of Pega GenAI Knowledge Buddy?",
    "type": "single",
    "options": [
      "To create automated test Cases for Pega applications.",
      "To help find and manage information efficiently.",
      "To generate code snippets for developers.",
      "To connect Pega applications to large language models."
    ],
    "correct": [1],
    "explanation": "Pega GenAI Knowledge Buddy is designed to act as an AI assistant that helps users quickly search, synthesize, and manage information across organizational knowledge bases."
  },
  {
    "id": 12,
    "section": "Application Development",
    "text": "A developer is designing a new application that will be used across multiple departments. Which guiding principle of modular enterprise reuse ensures that components can be modified without disrupting entire applications?",
    "type": "single",
    "options": [
      "Updateable",
      "Interoperable",
      "Configurable",
      "Modular"
    ],
    "correct": [0],
    "explanation": "The 'Updateable' principle allows application components to be enhanced or modified without breaking functionality or causing disruptions across the dependent system hierarchy."
  },
  {
    "id": 13,
    "section": "Case Management",
    "text": "In an Insurance Claim Case Type, the Assessment Stage includes multiple tasks such as Damage Estimation and Fraud Investigation. Different teams can complete both tasks independently. Which configuration best improves the overall claim resolution time?",
    "type": "single",
    "options": [
      "Use parallel Processes so each team can work on their respective task simultaneously.",
      "Include both tasks in a single Process, but use routing and Service-Level Agreements to ensure task completion.",
      "Remove all Processes and use only Steps in the Assessment Stage to support simultaneous work.",
      "Create one Process that uses Decision shapes to determine which team performs their task first."
    ],
    "correct": [0],
    "explanation": "Executing tasks concurrently via parallel processes allows independent teams to work simultaneously, reducing waiting time and speeding up case resolution."
  },
  {
    "id": 14,
    "section": "User Interface",
    "text": "Which two collaboration tools allow teams to communicate faster and share information more efficiently while resolving cases? (Choose two.)",
    "type": "multi",
    "options": [
      "Tags",
      "Pulse",
      "Widgets",
      "Dashboards"
    ],
    "correct": [0, 1],
    "explanation": "Pulse allows users to post instant messages and updates within the case context, while Tags help categorize and track cases for quick discovery."
  },
  {
    "id": 15,
    "section": "User Interface",
    "text": "Users must provide values to certain fields before submitting a job application form. Which configuration adds asterisks next to the field labels to indicate the mandatory fields on the form?",
    "type": "single",
    "options": [
      "Configure a disable when condition on the fields.",
      "Use a validate rule to verify the fields have a value.",
      "Configure the view and set the fields to always require user input.",
      "Use an Edit validate rule to verify whether each field has a value."
    ],
    "correct": [2],
    "explanation": "Setting fields to required in the view configuration automatically displays a mandatory indicator (asterisk) alongside the field label."
  },
  {
    "id": 16,
    "section": "Pega GenAI",
    "text": "How do Pega GenAI Agents enhance user interaction with applications?",
    "type": "single",
    "options": [
      "By helping users to learn complex programming languages during application development.",
      "By allowing users to naturally converse to retrieve information and delegate routine actions.",
      "By limiting user options to secure, predefined workflows that reduce complexity.",
      "By completely replacing the need for separate user interfaces in the application."
    ],
    "correct": [1],
    "explanation": "Pega GenAI Agents use natural language interaction to assist users in fetching context-relevant information and automating repetitive tasks."
  },
  {
    "id": 17,
    "section": "Application Development",
    "text": "You are designing an application that opens investment accounts. You create a child Case to approve the list of services available only to experienced investors. Once approved the parent Case copies the list of services from the child Case. While testing, you notice that the parent Case does not include the correct list of services that are approved in the child Case. Which two of the following approaches can you take to resolve this issue? (Choose two.)",
    "type": "multi",
    "options": [
      "Turn on data source simulation for the data page.",
      "Check the Application tab in the browser developer tool.",
      "Add an Edit Validate Rule to compare copied values.",
      "Use the Tracer tool in either App Studio or Dev Studio."
    ],
    "correct": [1, 3],
    "explanation": "Inspecting client-side data via browser tools and using the Tracer tool allows developers to monitor data propagation events and identify data transfer errors between cases."
  },
  {
    "id": 18,
    "section": "Case Management",
    "text": "Which two scenarios require you to configure conditional processing within a case type? (Choose two.)",
    "type": "multi",
    "options": [
      "In an application, customers can enter their member ID. If the ID is valid, the case advances past the Enter customer information process.",
      "A shopping application requires customers to enter their shipping address. If it matches their billing information, the information is automatically copied.",
      "A customer service application requires customers to select the type of request, so the requests are routed to the appropriate department.",
      "A museum ticketing application gives free tickets to students and seniors, so these individuals skip the payment information step."
    ],
    "correct": [0, 3],
    "explanation": "Bypassing a process based on a valid ID and skipping a payment step based on user demographics both require evaluating runtime conditions to skip or branch execution."
  },
  {
    "id": 19,
    "section": "User Interface",
    "text": "What is the purpose of the Details View?",
    "type": "single",
    "options": [
      "To display interactive forms for users to enter and update Case data.",
      "To enable users to post and respond to messages in the context of a Case.",
      "To render read-only Case data, including important fields and other information.",
      "To serve as a navigation menu for accessing the entire application."
    ],
    "correct": [2],
    "explanation": "The Details View presents read-only case information and summary metrics to users for quick contextual review."
  },
  {
    "id": 20,
    "section": "Pega GenAI",
    "text": "Which two features does Pega GenAI Autopilot provide to help developers with data management? (Choose two.)",
    "type": "multi",
    "options": [
      "Deleting unused data objects in the application permanently.",
      "Migrating data models from legacy systems automatically.",
      "Suggesting choices for picklist fields in the Data Model of the Case Type.",
      "Generating sample records for a Data Object to make testing easier."
    ],
    "correct": [2, 3],
    "explanation": "Pega GenAI Autopilot assists with data modeling by auto-generating contextual picklist value suggestions and creating mock sample records for testing."
  },
  {
    "id": 21,
    "section": "Case Management",
    "text": "When designing a Case lifecycle in Pega Blueprint, what should a developer ensure for optimal workflow design?",
    "type": "single",
    "options": [
      "Import documentation in the application context to reuse best practices from earlier projects.",
      "Create separate Case Types to handle various outcomes and exceptions to the workflow.",
      "Reduce relationships between Case Types to maintain independence and reusability.",
      "Ensure lifecycle completeness with a logical start, Resolution Stage, and exception paths."
    ],
    "correct": [3],
    "explanation": "Designing an optimal Case lifecycle requires ensuring complete lifecycle coverage including a structured start, defined resolution stages, and logical exception paths."
  },
  {
    "id": 22,
    "section": "Application Development",
    "text": "You need to populate a test page with valid data in order to verify that a Unit Test Rule runs as expected. Which approach ensures the Unit Test Rule runs correctly?",
    "type": "single",
    "options": [
      "Configure a validate rule to populate the page.",
      "Configure an assertion to set values for the test page.",
      "Run a data transform to create the test page.",
      "Refer data from a new Decision table in the Work- class."
    ],
    "correct": [2],
    "explanation": "Running a data transform is the standard method for setting up and populating test page contexts prior to executing unit test rules."
  },
  {
    "id": 23,
    "section": "Application Development",
    "text": "When creating a new version of a Ruleset in Pega Platform, what happens to the Rules in the previous version?",
    "type": "single",
    "options": [
      "The Rules are archived in a separate database",
      "The Rules are moved to the new Ruleset version",
      "The Rules are automatically deleted",
      "The Rules remain in the previous Ruleset version"
    ],
    "correct": [3],
    "explanation": "Rules in previous ruleset versions remain untouched in their original version to support rule resolution, backward compatibility, and version history."
  },
  {
    "id": 24,
    "section": "Data Management",
    "text": "A case type retrieves product data from an external system of record. Select the configuration option that ensures that the product data is current whenever the case is opened.",
    "type": "single",
    "options": [
      "Configure a Single Value property and select the Automatic reference to class instance option to reference the data.",
      "Configure a Page property and select the Manual data option. Use a data transform to reference the product data.",
      "Configure a Page property and select the Refer to a data page option to reference the product data.",
      "Configure a Page property and select the Copy data from a data page option to reference the product data."
    ],
    "correct": [2],
    "explanation": "Referencing a data page ensures that data is dynamically fetched from the system of record whenever accessed, keeping the view current."
  },
  {
    "id": 25,
    "section": "DevOps & Deployment",
    "text": "What is the primary purpose of the Security Checklist in Pega Platform?",
    "type": "single",
    "options": [
      "To provide a list of features and functionalities that are available in Pega Platform.",
      "To ensure the completion of necessary security tasks before deployment.",
      "To outline the roles and responsibilities of project team members during development.",
      "To streamline the deployment process of applications that require minimal security measures."
    ],
    "correct": [1],
    "explanation": "The Security Checklist enforces core security tasks and hardening guidelines before releasing an application into production."
  },
  {
    "id": 26,
    "section": "Application Development",
    "text": "Which scenario demonstrates how Dev Studio and App Studio supports modular reuse through studio interoperability?",
    "type": "single",
    "options": [
      "Technical developers create custom UI components in Dev Studio that business analysts can preview by running a Portal in App Studio.",
      "Business analysts create Case Types in App Studio, while technical developers modify the application Data Model in Dev Studio.",
      "Business analysts define the application Data Model in App Studio, which technical developers copy to create Case Type Data Models in Dev Studio.",
      "Technical developers create Data Transforms in Dev Studio and mark them as relevant records for use in App Studio."
    ],
    "correct": [3],
    "explanation": "Marking assets created in Dev Studio as relevant records allows low-code developers in App Studio to discover and reuse them seamlessly."
  },
  {
    "id": 27,
    "section": "Data Management",
    "text": "Which two methods can be used to uniquely identify a Data Record in Pega Platform? (Choose two.)",
    "type": "multi",
    "options": [
      "Custom key",
      "Data Page scope",
      "Case Type name",
      "pyGUID"
    ],
    "correct": [0, 3],
    "explanation": "Data records are uniquely identified within Pega system tables either via user-defined custom keys or auto-generated system pyGUIDs."
  },
  {
    "id": 28,
    "section": "User Interface",
    "text": "A bank is implementing a loan application process in which applicants need to provide personal information, financial details, and their employment history. The bank wants to reduce scrolling and optimize the window area. Which View configuration would best address this requirement?",
    "type": "single",
    "options": [
      "A List View configured as a Gallery.",
      "A Form View with a hierarchical form template.",
      "A Partial View with a Details template.",
      "A Full Page View with collapsed Summary panel."
    ],
    "correct": [1],
    "explanation": "Hierarchical form templates structure complex, multi-section forms effectively to minimize vertical scrolling and optimize screen real estate."
  },
  {
    "id": 29,
    "section": "User Interface",
    "text": "A government agency needs to create different portal experiences for citizens and internal staff. Which combination of two components would best support this requirement? (Choose two.)",
    "type": "multi",
    "options": [
      "Multiple themes with different color schemes.",
      "Multiple Full Page Views with different layouts.",
      "Separate landing pages with role-specific widgets.",
      "Different promoted actions for each user type."
    ],
    "correct": [0, 2],
    "explanation": "Utilizing distinct themes alongside dedicated, role-tailored landing pages with widgets provides distinct UI experiences for citizen and staff roles."
  },
  {
    "id": 30,
    "section": "User Interface",
    "text": "In a Pega application, which feature that supports accessibility ensures that form fields are properly associated with their labels?",
    "type": "single",
    "options": [
      "Labels automatically associated with their fields",
      "Support for alternative text for meaningful images",
      "Persistent placeholder text that meets contrast requirements",
      "Helper text for additional information about fields"
    ],
    "correct": [0],
    "explanation": "Pega's out-of-the-box accessible UI components automatically bind field labels to their corresponding input fields for screen readers and assistive technologies."
  },
  {
    "id": 31,
    "section": "Application Development",
    "text": "A Pega developer is setting up a test automation strategy. Which scenario best follows industry best practices?",
    "type": "single",
    "options": [
      "Focusing exclusively on manual testing to ensure quality.",
      "Building many unit tests and fewer integration tests.",
      "Implementing an equal number of tests of each test type for balanced coverage across all aspects of the application.",
      "Creating mostly UI tests to validate the application's appearance."
    ],
    "correct": [1],
    "explanation": "Industry best practices follow the test pyramid approach, which emphasizes building a large base of fast, reliable unit tests and fewer higher-level integration/UI tests."
  },
  {
    "id": 32,
    "section": "Security & Access",
    "text": "What is the primary purpose of authentication in Pega Platform?",
    "type": "single",
    "options": [
      "To determine which application features users can access after logging in.",
      "To verify the identity of users and systems before they access the application.",
      "To define which rulesets and versions operators can access.",
      "To assign users to specific access groups based on their job responsibilities."
    ],
    "correct": [1],
    "explanation": "Authentication is the process of confirming and validating the identity of users or external systems attempting to access the application."
  },
  {
    "id": 33,
    "section": "DevOps & Deployment",
    "text": "A developer creates a new Locations Data Object in their Workspace and confirms that the Data Records display as expected. What must happen before other team members can see these changes?",
    "type": "single",
    "options": [
      "The developer must push the changes to a Branch.",
      "The system administrator must approve the changes.",
      "The developer must log out and log back in to refresh the system.",
      "The team members must refresh their systems."
    ],
    "correct": [0],
    "explanation": "Developers work in isolated personal workspaces; changes must be pushed to a shared development branch for other team members to access them."
  },
  {
    "id": 34,
    "section": "User Interface",
    "text": "An automobile insurance quote case requires users to identify the make, model, and year of the vehicle to insure. To reduce the likelihood of errors, the make and model should be selectable from a set of drop-down lists. When the user selects a make, the contents of the model drop-down are filtered to display only appropriate models. With the make and model information defined in local data storage, what two actions do you perform to display the drop-down list of models? (Choose two.)",
    "type": "multi",
    "options": [
      "Configure a data transform to populate the list of vehicle models from a report.",
      "Configure a data transform to generate a list of models that match the selected vehicle make.",
      "Configure a data page to populate the list of vehicle models on the Clipboard.",
      "Configure a report definition to display models that match the selected vehicle make."
    ],
    "correct": [2, 3],
    "explanation": "To dynamically filter the dropdown based on the selected vehicle make, you configure a Report Definition with a parameter for vehicle make and source the options via a Data Page on the Clipboard."
  },
  {
    "id": 35,
    "section": "Data Management",
    "text": "Which Data Page type has a refresh strategy?",
    "type": "single",
    "options": [
      "Editable",
      "Savable",
      "Requestor",
      "Read-only"
    ],
    "correct": [3],
    "explanation": "Read-only Data Pages utilize refresh strategies to reload data automatically based on time elapsed or defined conditions."
  },
  {
    "id": 36,
    "section": "Case Management",
    "text": "Which statement correctly describes the relationship between Worklists and Work Queues?",
    "type": "single",
    "options": [
      "Worklists are shared among all operators while Work Queues are specific to individuals.",
      "Worklists contain assignments available to a Work Group while a work Queue is specific to an operator.",
      "Worklists contain only urgent assignments while Work Queues contain standard assignments.",
      "Worklists belong to individual operators while Work Queues are shared by Work Groups."
    ],
    "correct": [3],
    "explanation": "Worklists store assignments assigned to a specific individual operator, whereas Work Queues hold shared assignments accessible by a Work Group."
  },
  {
    "id": 37,
    "section": "Security & Access",
    "text": "What are the two primary purposes of defining roles in a Pega application? (Choose two.)",
    "type": "multi",
    "options": [
      "To establish user authentication methods.",
      "To assign Case work directly to a user.",
      "To specify users' permissions within the application.",
      "To determine how users interact with the application."
    ],
    "correct": [2, 3],
    "explanation": "Roles define permissions (what actions users can perform) and influence how users interact with application interfaces and portals."
  },
  {
    "id": 38,
    "section": "Application Development",
    "text": "A developer creates a Flow Action in App Studio through the Case Designer. How would they later access this same Rule in Dev Studio?",
    "type": "single",
    "options": [
      "Through the Data tab in the associated Case Type",
      "Through the application definition in the Development Branches menu",
      "Through the Records Explorer in the Process menu",
      "Through the App Explorer in the Data Model menu"
    ],
    "correct": [2],
    "explanation": "In Dev Studio, Flow Actions are process-related rules categorized under the Process category in the Records Explorer."
  },
  {
    "id": 39,
    "section": "Case Management",
    "text": "A customer service representative is handling an auto insurance accident claim that involves both vehicle damage and physical injury claims. Which Case structure is most appropriate for this scenario?",
    "type": "single",
    "options": [
      "Create three separate top-level Cases, one for each aspect of the claim, with no defined relationship.",
      "Create one parent Case for the accident claim, with two child Cases for vehicle damage and physical injury.",
      "Create a parent Case that resolves when either child Case is completed.",
      "Create one Case with separate Stages for vehicle damage and physical injury processing."
    ],
    "correct": [1],
    "explanation": "A parent Case representing the overall claim with child Cases for individual sub-claims (vehicle damage and physical injury) allows independent processing and lifecycle tracking."
  },
  {
    "id": 40,
    "section": "Reporting",
    "text": "What is the purpose of promoted filters in Insights?",
    "type": "single",
    "options": [
      "To restrict certain users from viewing sensitive data based on their Access Roles.",
      "To enhance data analysis by enabling users to retrieve specific information.",
      "To remove data that does not meet specific criteria from the database.",
      "To generate new Insights based on filtered data selections."
    ],
    "correct": [1],
    "explanation": "Promoted filters display prominently at the top of an Insight, giving users interactive control to quickly filter and analyze targeted datasets."
  },
  {
    "id": 41,
    "section": "Data Management",
    "text": "A customer wants to reuse the line items from a previous order in their current order. The solution must copy all item details (SKU, quantity, options, notes) from the prior order page into the current order page. Which Rule Type best meets this requirement?",
    "type": "single",
    "options": [
      "Declare expression",
      "Data page",
      "Function",
      "Data transform"
    ],
    "correct": [3],
    "explanation": "A Data Transform is used to copy or manipulate data between pages, making it ideal for copying item details from a previous order page to a current order page."
  },
  {
    "id": 42,
    "section": "User Interface",
    "text": "You want to ensure that application users enter a valid email in the Personal information View. How do you implement this requirement?",
    "type": "single",
    "options": [
      "Add an Email field type to the View.",
      "Use a calculated field in the View.",
      "Apply a validation to the View.",
      "Add helper text to the field."
    ],
    "correct": [0],
    "explanation": "The Email field type automatically includes built-in formatting and pattern validation to ensure users enter a properly structured email address."
  },
  {
    "id": 43,
    "section": "Application Development",
    "text": "What is the primary difference between user-level and application-level test coverage reports?",
    "type": "single",
    "options": [
      "User-level reports are accessible only to administrators, while application-level reports are accessible to all operators.",
      "User-level reports only include individual operators tests, while application-level reports include operator and system tests.",
      "User-level reports identify the application performance for individual operators, while application-level reports focus on limited performance metrics.",
      "User-level reports are generated for individual operators, while application-level reports aggregate results from multiple operators."
    ],
    "correct": [3],
    "explanation": "User-level test coverage reports measure coverage for a single operator's sessions, whereas application-level reports consolidate coverage metrics across multiple operators."
  },
  {
    "id": 44,
    "section": "Case Management",
    "text": "You are developing a human resources application. A partial Case Type is shown in the following image: A business requirement states: A manager must schedule an interview with a qualified applicant. The interview should be scheduled within two business days after the manager qualifies the applicant, although one business day is preferred. You meet this business requirement by applying a goal and deadline to the ______________________.",
    "image": "img/image44.png",
    "imageAlt": "Partial Case Type diagram for interview scheduling",
    "type": "single",
    "options": [
      "Schedule interview Step",
      "Qualify Stage",
      "Schedule Interview Process",
      "Case Type"
    ],
    "correct": [0],
    "explanation": "Goals and deadlines (Service Level Agreements) applied at the Step level enforce timeframes for specific task completion, such as scheduling an interview."
  },
  {
    "id": 45,
    "section": "Application Development",
    "text": "For which use case do you create a new Rule in a Pega Platform application?",
    "type": "single",
    "options": [
      "A designer uses App Studio to modify a View to use a two-column template.",
      "A developer creates a Service-Level Agreement to configure a passed deadline interval.",
      "A designer reuses a preconfigured View on multiple Views in a Case.",
      "A developer creates a new database table for storing application data."
    ],
    "correct": [1],
    "explanation": "Creating a new Service-Level Agreement (SLA) defines explicit business goals, deadlines, and escalations, which adds a new rule instance to the application ruleset."
  },
  {
    "id": 46,
    "section": "Application Development",
    "text": "A development team is working on updates to the Hotel Feedback Case Type. The project manager wants to track and manage the workload of the team more effectively for traceability. Which configuration meets this requirement?",
    "type": "single",
    "options": [
      "Create a feature in Agile Workbench and link the Case Type update stories to it",
      "Create a Branch Ruleset that contains all Rules that are updated by the team",
      "Create a copy of the Case Type and add it to the latest application Ruleset stack",
      "Create a subfeature in Agile Workbench for each team member to create stories"
    ],
    "correct": [0],
    "explanation": "Creating a feature in Agile Workbench and associating user stories to it provides centralized tracking and traceability for application enhancements."
  },
  {
    "id": 47,
    "section": "Data Management",
    "text": "Which three practices help ensure data integrity in Pega Platform applications? (Choose three.)",
    "type": "multi",
    "options": [
      "Ensure data supports the intended business logic.",
      "Validate that data conforms to the expected type.",
      "Associate data with a case during processing.",
      "Display data in a user interface View.",
      "Limit data values to an approved set or range."
    ],
    "correct": [0, 1, 4],
    "explanation": "Data integrity is maintained by validating input types, restricting allowed values to valid ranges, and ensuring data aligns with underlying business rule logic."
  },
  {
    "id": 48,
    "section": "Data Management",
    "text": "In an onboarding application, a member of Human Resources enters information about a new employee. New employee information should be pushed to the system of record after this step. How do you implement this requirement?",
    "type": "single",
    "options": [
      "Configure a Run Data Transform Step with an Activity to save the data.",
      "Configure the Employee data object with an Update Details Action.",
      "Configure a pre-processing action for a Flow Rule with a data transform.",
      "Configure a savable data page and a Save Data Page automation step."
    ],
    "correct": [3],
    "explanation": "Using a Savable Data Page in conjunction with a Save Data Page automation step allows Pega to persist updated data directly back to an external system of record."
  },
  {
    "id": 49,
    "section": "Security & Access",
    "text": "A financial services company is implementing a new Pega application alongside their existing customer portal and document management system. The IT Department wants users to access all three systems without repeatedly entering credentials. When configuring single sign-on (SSO) in the Pega application, what does this primarily achieve?",
    "type": "single",
    "options": [
      "Assigns appropriate roles for access control automatically across systems.",
      "Grants access to specific UI elements in the application based on user roles.",
      "Confirms the identity of the user during the initial login process.",
      "Sets consistent session timeout rules for all authenticated user."
    ],
    "correct": [2],
    "explanation": "Single Sign-On (SSO) functions primarily as an authentication mechanism that verifies user identity across federated applications through a single sign-in event."
  },
  {
    "id": 50,
    "section": "Case Management",
    "text": "The reporting structure for each employee is Employee -> Manager -> Director. Timesheets for employees require the following approvals: ♦ Regular 40 hours requires Manager approval ♦ Any overtime requires Director approval ♦ Worked on weekend requires VP Finance approval ♦ Negative time-off balance requires HR Director approval Which two scenarios require an authority matrix? (Choose two.)",
    "type": "multi",
    "options": [
      "IT employee works overtime",
      "HR employee worked on the weekend",
      "HR employee works a regular 40 hours",
      "IT employee has a negative time-off balance"
    ],
    "correct": [1, 3],
    "explanation": "An Authority Matrix routing structure is required when approvals must go outside the standard reporting line (such as routing a weekend request to VP Finance or a negative balance to HR Director)."
  },
  {
    "id": 51,
    "section": "Data Management",
    "text": "In which three situations can you use a data transform? (Choose three.)",
    "type": "multi",
    "options": [
      "To perform an action that allows the user to update a reservation",
      "To set the destination location as the arrival location",
      "To create a new property after case creation",
      "To set the default arrival date to five days in the future",
      "To copy the first and last name properties into a single property value"
    ],
    "correct": [1, 3, 4],
    "explanation": "Data transforms are used to initialize, set, copy, and concatenate data property values within a clipboard context."
  },
  {
    "id": 52,
    "section": "Decisioning",
    "text": "In a catering application, the price is tiered by catering package and party size. Customers select a catering package and enter their expected party size to receive a cost estimate. For each package, different guest-count ranges map to a per-guest rate. How do you implement this requirement?",
    "type": "single",
    "options": [
      "Add a field calculated with an expression.",
      "Add a data transform with calculation logic.",
      "Add a decision shape with a custom condition.",
      "Add a field calculated with a decision table."
    ],
    "correct": [3],
    "explanation": "A Decision Table maps multi-variable combinations, such as package types and guest count ranges, to calculated output rates."
  },
  {
    "id": 53,
    "section": "Security & Access",
    "text": "A government agency is developing a Pega Platform application for processing citizen requests. Which statement accurately describes a benefit of identifying application Personas in this scenario?",
    "type": "single",
    "options": [
      "It streamlines development by clarifying the needs of individual users.",
      "It prevents unauthorized users from accessing the application.",
      "It provides specific interfaces and experiences for different user roles.",
      "It ensures that users follow recommended procedures when completing tasks."
    ],
    "correct": [2],
    "explanation": "Personas represent types of users and help designers tailor distinct interfaces, portals, and capabilities for various roles."
  },
  {
    "id": 54,
    "section": "Case Management",
    "text": "Software requests need to be reviewed by an employee's manager. How do you implement this requirement?",
    "type": "single",
    "options": [
      "Configure a cascading approval.",
      "Add a Send Email automation step.",
      "Add an Approve/Reject step.",
      "Route an assignment to the manager."
    ],
    "correct": [2],
    "explanation": "An Approve/Reject step provides standard lifecycle automation for routing tasks for explicit managerial sign-off or rejection."
  },
  {
    "id": 55,
    "section": "Case Management",
    "text": "An application should identify when a customer has submitted multiple tickets for the same issue. How do you implement this requirement?",
    "type": "single",
    "options": [
      "An Approve/Reject step is routed to a Work group for review.",
      "A dashboard organizes and filters tickets by customer.",
      "A Create case automation step creates an Issue verification Case.",
      "A Search duplicate cases step is added to the Create stage."
    ],
    "correct": [3],
    "explanation": "Adding a Search Duplicate Cases step during case creation enables automatic evaluation to flag potential duplicate case entries."
  },
  {
    "id": 56,
    "section": "Case Management",
    "text": "What marks the beginning of the passed deadline interval?",
    "type": "single",
    "options": [
      "The Assignment creation time.",
      "The Case creation time.",
      "The end of the deadline interval.",
      "The end of the goal interval."
    ],
    "correct": [2],
    "explanation": "The passed deadline interval in a Service Level Agreement (SLA) starts immediately after the deadline interval expires."
  },
  {
    "id": 57,
    "section": "Reporting",
    "text": "A sales manager needs to analyze quarterly revenue across five different regional dashboards, each containing multiple Insights. The manager wants to filter all Insights simultaneously to show only data for the Technology product category. Which dashboard feature can do this?",
    "type": "single",
    "options": [
      "Using a Data Transform to pre-filter the sales data before display.",
      "Defining a promoted filter in the dashboard.",
      "Creating a custom landing page with embedded Insight widgets.",
      "Adding a Case Type reference field to each dashboard."
    ],
    "correct": [1],
    "explanation": "Promoted filters configured at the dashboard level allow users to dynamically apply global filters across multiple Insights."
  },
  {
    "id": 58,
    "section": "Case Management",
    "text": "What are the two main wait condition types that you can define in a Wait Step? (Choose two.)",
    "type": "multi",
    "options": [
      "Case dependency",
      "Timer",
      "Data validation",
      "User approval"
    ],
    "correct": [0, 1],
    "explanation": "A Wait Step can pause case execution based on a set duration/time (Timer) or until another case reaches a specific status (Case dependency)."
  },
  {
    "id": 59,
    "section": "Decisioning",
    "text": "A moving company provides customers with a tool that recommends a moving vehicle based on the number of bedrooms in their current living space and whether they are planning to move heavy furniture like bed frames, mattresses, or couches. Based on the customer inputs, a decision table presents the customer with a recommendation. Which two configurations do you use together to build the decision table? (Choose two.)",
    "type": "multi",
    "options": [
      "Create a column for the recommended moving vehicle.",
      "Create two rows, one for the number of bedrooms and one for whether the customer is moving heavy furniture.",
      "Create a row for each of the recommended moving vehicles.",
      "Create two columns, one for the number of bedrooms and one for whether the customer is moving heavy furniture."
    ],
    "correct": [0, 3],
    "explanation": "Decision tables use columns for input evaluation variables and an output column to return the resulting recommendation."
  },
  {
    "id": 60,
    "section": "Security & Access",
    "text": "In Pega Platform, what is the relationship between a Persona and an Access role?",
    "type": "single",
    "options": [
      "Every Access role maps to a Persona, but not every Persona maps to a role.",
      "Every Persona maps to an Access role, but not every role maps to a Persona.",
      "Personas and Access roles must have a one-to-one relationship for proper security configuration.",
      "Multiple Personas can share the same Access role, but each Persona must have at least one unique Access role."
    ],
    "correct": [1],
    "explanation": "Every Persona maps to an underlying Access Role to govern permissions, but administrative or system roles exist that do not correspond to user Personas."
  }
]
