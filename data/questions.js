// Generated from questions.json; question content is maintained in that source file.
const QUESTIONS = [
  {
    "id": 1,
    "section": "Tools, MCP & Claude Code",
    "text": "Your Claude agent has access to a tool that retrieves customer records. A teammate has noticed that the agent occasionally calls the tool with arguments the schema does not declare, and the tool's downstream service returns an error each time. The teammate proposes loosening the schema so the tool accepts whatever arguments the model produces.\n\nHow would you respond?",
    "type": "single",
    "options": [
      "Add a system prompt instruction telling the model to produce schema-conforming arguments, treating the prompt instruction as the primary mechanism for keeping the agent's tool calls valid.",
      "Keep the schema strict, validate arguments before dispatching, and return a structured error so the agent can retry.",
      "Remove the schema entirely and rely on the downstream service to reject invalid calls, treating the downstream service as the team's primary enforcement layer.",
      "Loosen the schema as the teammate proposed so the downstream service receives every call the agent makes during normal operation."
    ],
    "correct": [
      1
    ],
    "explanation": "Strict schemas combined with pre-dispatch validation and structured error handling allow the agent to self-correct without causing downstream service failures."
  },
  {
    "id": 2,
    "section": "Agent & Workflow Architecture",
    "text": "A new agent your team built handles customer support tickets, but it routinely gets confused when a single ticket spans billing, shipping, and product issues. The agent often loses track of which sub-issue it has already addressed and revisits the same one. The team is considering architectural changes.\n\nWhat architectural change would you recommend?",
    "type": "single",
    "options": [
      "Introduce an orchestrator agent that delegates billing, shipping, and product sub-issues to dedicated subagents.",
      "Switch to a deterministic workflow that handles billing, shipping, and product issues in a fixed sequence.",
      "Increase the size of the agent's context window so it can hold the full ticket history at once.",
      "Add detailed prompting that instructs the agent to track which sub-issues have been resolved and which remain."
    ],
    "correct": [
      0
    ],
    "explanation": "The orchestrator pattern with dedicated subagents isolates context per domain, preventing the agent from losing track of multi-domain issues in a single context window."
  },
  {
    "id": 3,
    "section": "Prompt & Context Engineering",
    "text": "Your Claude application is hitting context window limits when processing long customer service transcripts. A junior developer suggests increasing the temperature parameter to fix the issue.\n\nHow would you respond?",
    "type": "single",
    "options": [
      "Increase the temperature parameter as the junior developer suggested and observe whether the context window issue resolves over the next several runs of the application in production.",
      "Adjust the temperature parameter together with the max_tokens parameter, treating the combined adjustment as the team's mechanism for managing context window pressure during long-transcript processing.",
      "Remove the system prompt entirely to make room for longer transcripts in each request, freeing up context window space the system prompt would otherwise consume.",
      "Explain that temperature controls sampling randomness and is unrelated to context capacity, then address the context issue through summarization or chunking."
    ],
    "correct": [
      3
    ],
    "explanation": "Temperature controls sampling randomness, not context size. Context window limits must be addressed by reducing the input size via summarization or chunking.\nTemperature  la một thuật ngữ dùng để chỉ độ nhiễu (randomness) hoặc tính sáng tạo của mô hình khi tạo văn bản:\n• Temperature thấp (gần 0): Mô hình sẽ trở nên rất \"nghiêm túc\", máy móc và an toàn. Nó luôn chọn những từ có xác suất cao nhất, giống như một lập trình viên chỉ làm theo một lối mòn duy nhất. Thích hợp cho việc code, giải toán, hoặc trích xuất dữ liệu.\n• Temperature cao (gần 1 hoặc hơn): Mô hình sẽ trở nên \"bay bổng\", sáng tạo và ngẫu nhiên hơn. Nó sẵn sàng thử nghiệm các từ ngữ ít phổ biến hơn để tạo ra câu trả lời bất ngờ. Thích hợp cho việc viết văn thơ, lên ý tưởng (brainstorming)."
  },
  {
    "id": 4,
    "section": "Tools, MCP & Claude Code",
    "text": "You are running Claude Code as part of an automated continuous integration pipeline. The pipeline needs Claude Code to execute a set of well-defined tasks without prompting for confirmation, and the output needs to be captured for downstream processing.\n\nHow would you configure the pipeline?",
    "type": "single",
    "options": [
      "Replace Claude Code with a different tool that does not require any configuration to operate without confirmation prompts in the pipeline.",
      "Run Claude Code in headless mode with the required permissions configured in settings.json and capture its output for downstream processing.",
      "Disable Claude Code's confirmation prompts globally across all environments so the pipeline runs without interruption from any prompt.",
      "Run Claude Code in interactive mode and have a developer manually approve every confirmation prompt while the pipeline executes its tasks."
    ],
    "correct": [
      1
    ],
    "explanation": "For automated CI/CD pipelines, tools must run without human intervention. Headless mode with predefined permissions ensures tasks execute without interactive confirmation prompts."
  },
  {
    "id": 5,
    "section": "Prompt & Context Engineering",
    "text": "Your application uses the Messages API to handle multi-turn conversations. Each new turn resends the entire conversation history, and your token costs are growing as conversations get longer. You suspect there is a more efficient approach.\n\nHow would you address this?",
    "type": "single",
    "options": [
      "Use prompt caching to reuse the static portions of the conversation context across turns instead of paying for them at the normal input-token rate on every request the application sends.",
      "Switch to the Batch API for every turn so the per-call cost is reduced, treating the batch as the team's primary cost-control mechanism for multi-turn work.",
      "Truncate every conversation to the last two messages so that token usage stays low and costs remain predictable across the application's normal operation.",
      "Summarize each conversation after every turn and replace the full history with the summary on the next request, reducing token count at the cost of fidelity."
    ],
    "correct": [
      0
    ],
    "explanation": "Prompt caching is specifically designed to reuse static parts of the prompt (like conversation history) across turns, significantly reducing token costs and latency."
  },
  {
    "id": 6,
    "section": "Prompt & Context Engineering",
    "text": "You are designing a Claude application that will require structured JSON output for downstream processing. The output schema is well-defined, and downstream systems will reject malformed JSON.Your application design would ...",
    "type": "single",
    "options": [
      "Structure the prompt to request output in a schema that is described in plain English, with downstream systems parsing whatever shape Claude produces.",
      "Define a clear schema and structure the prompt to request output in that schema, with downstream systems handling any validation needed",
      "Define a clear schema, structure the prompt to request output in that schema, and validate Claude's output against the schema before passing it downstream.",
      "Avoid structured output and use free-form text everywhere instead, on the grounds that free-form text is more flexible and handles edge cases better than structured schemas."
    ],
    "correct": [
      2
    ],
    "explanation": "Defining a clear schema, prompting for it, and validating the output before downstream processing is the standard best practice for robust structured data extraction."
  },
  {
    "id": 7,
    "section": "Testing & Operations",
    "text": "The Claude application your team built has grown over six months, and the prompt-handling code has accumulated duplication and tangled control flow. The functionality is working, but new features are getting harder to add.\n\nHow would you address this?",
    "type": "single",
    "options": [
      "Plan a refactoring pass to consolidate duplicated logic, separate concerns, and simplify control flow before adding new features.",
      "Refactor the prompt-handling code in small increments as part of each new feature ticket, treating the cleanup as a side effect of feature work.",
      "Continue adding features and plan a refactoring pass after the next two release cycles when the team has more bandwidth for internal work.",
      "Move all the prompt-handling code into a single large function to reduce the number of files developers have to navigate when reading the code."
    ],
    "correct": [
      0
    ],
    "explanation": "Accumulated technical debt and tangled control flow should be addressed through dedicated refactoring to separate concerns before adding new features."
  },
  {
    "id": 8,
    "section": "Agent & Workflow Architecture",
    "text": "You are designing a multi-step Claude workflow where some steps must reason without seeing the full prior conversation history. The team wants to keep specific context isolated to specific steps. The context engineering technique you would use is...",
    "type": "single",
    "options": [
      "Augmenting the context with all available content at every step so each step has access to the entire prior history of the workflow during its reasoning.",
      "Using a single global prompt that applies to every step in the workflow no matter what each step is reasoning about during its run.",
      "Context isolation through subagents or multi-step agentic workflows that scope each step's context to only what the step needs.",
      "Embedding the full prior history in each step regardless of whether the step needs the prior history for its reasoning."
    ],
    "correct": [
      2
    ],
    "explanation": "Context isolation via subagents or multi-step workflows ensures each reasoning step only accesses relevant information, avoiding confusion from unrelated history."
  },
  {
    "id": 9,
    "section": "Tools, MCP & Claude Code",
    "text": "You are building an MCP server that exposes several internal data sources as MCP resources. The server needs to be deployed so multiple Claude applications can integrate with it.\n\nHow would you approach the build and deployment?",
    "type": "single",
    "options": [
      "Author the server with clearly defined resources, tools, and prompts, choose a communication pattern, and deploy to an accessible hosting environment.",
      "Build the MCP server with resource and tool definitions scoped to the first Claude application that needs it, and extend the definitions to additional applications as each integration is requested.",
      "Deploy the MCP server only on individual developer machines, with the Claude applications unable to reach the server outside each developer's machine.",
      "Bypass the MCP server and embed each data source directly in every Claude application that needs the data, with each application maintaining its own integration."
    ],
    "correct": [
      0
    ],
    "explanation": "An MCP (Model Context Protocol) server is designed to be authored centrally with defined resources and tools, then deployed so multiple applications can securely integrate with it."
  },
  {
    "id": 10,
    "section": "Security & Guardrails",
    "text": "Your Claude agent's hooks are currently triggered for every action, which slows down the agent significantly even when actions pose no risk. The team wants to scope hooks more carefully.\n\nHow would you scope the hooks?",
    "type": "single",
    "options": [
      "Scope hooks to only the high-risk actions, such as destructive operations or sensitive data access, and remove hooks from lowrisk actions to balance safety with performance.",
      "Disable all hooks while the team re-scopes them, treating the period of no hook enforcement as a temporary state during the re-scoping work.",
      "Disable the agent during peak hours so the hook overhead does not slow the application down during the busiest periods of the day across the application's operation.",
      "Replace hooks with system prompt instructions on the grounds that prompt instructions can produce the same enforcement effect that hooks produce on the agent's actions."
    ],
    "correct": [
      0
    ],
    "explanation": "Scoping hooks to high-risk actions (like destructive operations) provides the necessary safety guardrails without adding unnecessary latency to low-risk operations."
  },
  {
    "id": 11,
    "section": "Testing & Operations",
    "text": "A teammate has submitted a pull request that adds a Claude-powered feature to your service. The code works, but the prompt and model selection are hard-coded inline, error handling is missing, and there are no tests for the integration.\n\nWhat would you request during code review?",
    "type": "single",
    "options": [
      "Approve the pull request and add the missing pieces yourself in a follow-up commit so the teammate can move on to other work immediately.",
      "Approve the pull request as-is, on the grounds that the feature works in the happy path and the missing pieces can be added in follow-up commits.",
      "Request changes that move prompt and model configuration to a configurable location and add tests, treating the missing error handling as a follow-up release item.",
      "Request changes that move prompt and model configuration to a configurable location, add error handling for Claude API failures, and add tests for the integration."
    ],
    "correct": [
      3
    ],
    "explanation": "Hardcoding configurations and lacking error handling are poor practices. Configurations should be externalized, and integrations require tests and error handling for API failures."
  },
  {
    "id": 12,
    "section": "Security & Guardrails",
    "text": "Your Claude application receives untrusted input from external sources. The team is establishing how the application should treat this untrusted input. Untrusted input would be...",
    "type": "single",
    "options": [
      "Validated and sanitized before being incorporated into prompts, and treated as data the model should not interpret as instructions.",
      "Treated identically to trusted input from internal sources, on the grounds that all input the application receives can be handled the same way",
      "Routed through a separate Claude application with more lax security controls so the original application does not handle the untrusted input directly.",
      "Blocked entirely so the application accepts only trusted input, with no path for legitimate external input the application might process."
    ],
    "correct": [
      0
    ],
    "explanation": "Untrusted external input must always be validated and sanitized before inclusion in prompts to prevent prompt injection and security vulnerabilities."
  },
  {
    "id": 13,
    "section": "Tools, MCP & Claude Code",
    "text": "A teammate has asked you to explain when a Skill would be the right choice over an MCP server. The teammate is unsure how the two differ in practice when both can be reused across teams.\n\nHow would you explain the distinction?",
    "type": "single",
    "options": [
      "A Skill and an MCP server are equivalent extension mechanisms that the team can use interchangeably for any reusable capability that needs to be accessible across teams.",
      "A Skill is the older mechanism and an MCP server is the newer one, so the team should prefer an MCP server for any reusable capability that the team builds going forward.",
      "A Skill is preferable for cross-team reuse because it loads more efficiently than an MCP server during normal operation in the team's typical multi-team workloads.",
      "A Skill bundles prompts, scripts, and data into a package the model loads as a unit while an MCP server exposes resources, tools, and prompts through a standard client interface"
    ],
    "correct": [
      3
    ],
    "explanation": "Skills are packaged units of prompts and scripts loaded by the model, whereas MCP servers use standard client interfaces to expose resources and tools."
  },
  {
    "id": 14,
    "section": "Prompt & Context Engineering",
    "text": "Your Claude application runs long agentic workflows where the agent makes many tool calls, and the conversation history grows quickly. After about 20 tool calls, you notice the agent's responses become less focused and sometimes ignore earlier task constraints.\n\nHow would you address this?",
    "type": "single",
    "options": [
      "Remove tool calling from the workflow entirely so the agent operates as a single textgeneration step with no tool outputs accumulating in the context window.",
      "Apply context engineering techniques such as tool output pruning or compaction to keep the active task state visible while reducing the volume of older content.",
      "Increase the model's context window so the agent can hold every tool output at full detail across the entire workflow no matter how many tool calls it accumulates.",
      "Restart the agent every five tool calls to prevent any drift, with the agent losing all task state at each restart point during the workflow."
    ],
    "correct": [
      1
    ],
    "explanation": "Tool output pruning or compaction reduces the token volume of older, irrelevant steps while keeping the active task state visible, preventing the agent from losing focus."
  },
  {
    "id": 15,
    "section": "Testing & Operations",
    "text": "Your team is preparing to roll out a configuration change that updates several prompt versions across a Claude application used by multiple downstream systems. The change has already been tested in staging, but the team has not assessed how the prompt change will affect each downstream system that depends on the application's output.\n\nWhat would you do before rolling out the change?",
    "type": "single",
    "options": [
      "Assess the configuration impact on each downstream system before rolling out, and coordinate with downstream system owners as needed.",
      "Document the prompt version changes in the application changelog and proceed with the rollout, treating the staging test results as sufficient evidence of impact across all downstream systems.",
      "Notify downstream system owners that a change is coming and schedule the rollout for the following week, without conducting a formal impact assessment.",
      "Limit the rollout to systems that were explicitly included in staging testing, and defer all other downstream systems until a later release cycle."
    ],
    "correct": [
      0
    ],
    "explanation": "Prompt changes can alter output formats or nuances. Assessing downstream impact is necessary to ensure dependent systems won't break from the updated outputs."
  },
  {
    "id": 16,
    "section": "Prompt & Context Engineering",
    "text": "Prompt changes can alter output formats or nuances. Assessing downstream impact is necessary to ensure dependent systems won't break from the updated outputs.",
    "type": "single",
    "options": [
      "Define explicit session expiration rules, state reset triggers, and rules for starting fresh sessions so stale context does not leak into new conversations.",
      "Define a single short session timeout that applies across all conversations and treat the timeout as the application's complete session lifecycle mechanism.",
      "Define explicit session expiration rules but rely on users to start new conversations when they want fresh context, with no automatic reset triggers in the application.",
      "Define state reset triggers tied to specific application events but apply them across all sessions globally, with no persession expiration rules."
    ],
    "correct": [
      0
    ],
    "explanation": "Explicit session expiration and reset triggers ensure that stale or irrelevant context from previous interactions does not negatively influence new conversations.\n• Quản lý ngữ cảnh phiên (Session Lifecycle): Khi thay đổi prompt hoặc cập nhật hệ thống, dữ liệu cũ (stale context) từ các phiên làm việc trước đó có thể làm nhiễu hoặc phá vỡ cấu trúc đầu ra dự kiến của hệ thống hạ tầng (downstream).\n• Giải pháp toàn diện: Để đảm bảo tính nhất quán và ngăn chặn rò rỉ ngữ cảnh, ứng dụng cần một cơ chế quản lý vòng đời chặt chẽ bao gồm cả 3 yếu tố: quy tắc hết hạn phiên rõ ràng (expiration rules), các điều kiện kích hoạt xóa trạng thái (reset triggers) dựa trên sự kiện, và quy trình khởi tạo phiên mới hoàn toàn sạch sẽ."
  },
  {
    "id": 17,
    "section": "Testing & Operations",
    "text": "Your Claude application's error handling currently logs every API error with the same severity level. The team wants to differentiate between errors that should page an on-call engineer and errors that should be logged for later review.\n\nHow would you structure the error handling?",
    "type": "single",
    "options": [
      "Page on every error, on the grounds that paging guarantees that no error is missed by the team during normal operation across the application's lifecycle",
      "Disable logging for any error that does not page, treating nonpaging errors as not worth recording for later review either.",
      "Categorize errors by severity based on impact and recoverability, then route each category to the appropriate channel for paging or logging.",
      "Log every error with the same severity, on the grounds that differentiating severity adds complexity that does not pay off in most application setups over time."
    ],
    "correct": [
      2
    ],
    "explanation": "Categorizing errors by severity allows critical, actionable issues to page engineers while non-critical transient errors are logged, preventing alert fatigue."
  },
  {
    "id": 18,
    "section": "Testing & Operations",
    "text": "Your team's Claude application has been in production for a year, and the team has decided to formalize its testing strategy. Currently, the team writes ad-hoc tests for individual features but has no overall testing approach.\n\nWhat testing approach would you formalize?",
    "type": "single",
    "options": [
      "Adopt a test-driven development practice where unit tests are written before each feature is implemented and must pass before code is merged.",
      "Define unit tests for individual functions, integration tests for the Claude integration, and end-to-end tests for critical user flows, applied consistently across the codebase.",
      "Continue writing ad-hoc tests as features ship and introduce a peer review step to ensure each test adequately covers the feature being released.",
      "Define a single testing approach that uses end-to-end tests and apply it consistently across all new features as they are added to the codebase."
    ],
    "correct": [
      1
    ],
    "explanation": "A formal testing strategy for LLM apps should include unit tests for functions, integration tests for API interactions, and end-to-end tests for core user flows."
  },
  {
    "id": 19,
    "section": "Prompt & Context Engineering",
    "text": "Your Claude application uses structured output that is consumed by downstream code. The team wants to handle malformed or unexpected output gracefully so it does not crash downstream systems. The best choice for handling this issue would be to...",
    "type": "single",
    "options": [
      "Crash on any unexpected output and require manual recovery on affected requests the application handles during normal operation.",
      "Silently drop any output that does not match expectations so downstream systems do not see the malformed output the application receives from the model.",
      "Use the output the model produces and leave schema enforcement to a later phase of production after the application is more complete.",
      "Apply defensive parsing to handle unexpected fields, missing values, and type mismatches that the downstream code might otherwise crash on."
    ],
    "correct": [
      3
    ],
    "explanation": "Defensive parsing allows the application to handle unexpected LLM output gracefully (e.g., missing fields or type mismatches) without crashing downstream systems."
  },
  {
    "id": 20,
    "section": "Claude APIs & Models",
    "text": "Your team is preparing a new Claude application for production, and the product team has asked for a cost projection. The team needs to estimate the cost based on expected request volume, average input length, and average output length.\n\nHow would you build the projection?",
    "type": "single",
    "options": [
      "Build a cost model that uses the average per-request cost from a similar Claude application the team built last year, scaling that figure by expected request volume",
      "Build a cost model that combines expected request volume, average input tokens, average output tokens, the chosen model's pricing, and any caching benefits.",
      "Build a cost model that combines expected request volume and average input tokens, treating output tokens as a small enough share of cost to leave out of the projection.",
      "Build a cost model based on expected request volume and the chosen model's pricing, treating average input and output token counts as variables to be estimated post-launch."
    ],
    "correct": [
      1
    ],
    "explanation": "An accurate LLM cost model must account for request volume, average input and output tokens, the specific model's pricing, and the impact of prompt caching.\n• Các yếu tố cấu thành chi phí: Mô hình giá của Anthropic (Claude API) tính phí riêng biệt dựa trên số lượng Input Tokens (đầu vào) và Output Tokens (đầu ra), kết hợp với số lượng yêu cầu (request volume). Do đó, một bảng dự toán chi phí chính xác bắt buộc phải bao gồm đầy đủ các biến số này.\n• Tối ưu hóa chi phí với Caching: Claude hỗ trợ tính năng Prompt Caching giúp giảm tới 90% chi phí cho các token đầu vào được lặp lại (như system prompt dài hoặc tài liệu ngữ cảnh cố định). Việc đưa lợi ích từ bộ nhớ đệm (caching benefits) vào mô hình dự toán sẽ giúp doanh nghiệp có được con số sát với thực tế nhất."
  },
  {
    "id": 21,
    "section": "Testing & Operations",
    "text": "Your Claude application validates structured output but has been treating validation failures as terminal errors. Each validation failure causes the entire user request to fail. The team wants to handle validation failures more gracefully.\n\nHow would you handle the validation failures?",
    "type": "single",
    "options": [
      "Pass validation failures directly to downstream systems and let each downstream system decide how to handle the malformed output.",
      "Disable output validation until the underlying cause of validation failures has been identified and addressed in a future release.",
      "Treat validation failures as a recognized error path that triggers retry, repair, or fallback logic before failing the user request.",
      "Tell users that validation failures are unavoidable and instruct them to perform manual accuracy checks before relying on outputs."
    ],
    "correct": [
      2
    ],
    "explanation": "Validation failures should be treated as recoverable errors, allowing the application to trigger a retry or fallback mechanism (like asking the LLM to fix the format).\nPhương pháp gửi lại thông báo lỗi cấu trúc cho Claude để mô hình tự sửa (LLM-based repair) là một mẫu thiết kế rất phổ biến."
  },
  {
    "id": 22,
    "section": "Claude APIs & Models",
    "text": "You are choosing a Claude model for a high-volume classification task. Each classification is straightforward, latency requirements are tight, and per-request cost matters at scale.\n\nWhich model would you choose?",
    "type": "single",
    "options": [
      "A mid-tier Claude model selected by default, because mid-tier models balance quality and cost in a way the team can apply across most tasks.",
      "Multiple Claude models in series, where each request runs through more than one model and the application combines the outputs into a final classification.",
      "A smaller, faster Claude model, because the task is straightforward and the workload prioritizes latency and perrequest cost at scale.",
      "The largest, highest-capability Claude model, to maximize quality on every classification the application produces during normal operation across all requests."
    ],
    "correct": [
      2
    ],
    "explanation": "For straightforward, high-volume tasks with tight latency requirements, smaller models (like Haiku) are optimal because they prioritize speed and lower costs."
  },
  {
    "id": 23,
    "section": "Security & Guardrails",
    "text": "Your Claude agent performs database operations. A recent incident occurred where the agent ran a destructive query that affected production data. The team wants to add deterministic controls to prevent similar incidents.\n\nHow would you prevent similar incidents?",
    "type": "single",
    "options": [
      "Run the agent only during business hours when humans are available to monitor its activity, treating the schedule as the primary control mechanism for destructive operations.",
      "Add Claude hooks that intercept database operations and apply deterministic checks, such as blocking destructive queries or requiring approval, before the queries execute.",
      "Switch to a higher-capability Claude model on the grounds that a more capable model is less likely to run destructive queries during normal operation across all requests.",
      "Add a system prompt instruction telling the agent to be careful with database operations on every request the application handles during normal operation across all incoming traffic."
    ],
    "correct": [
      1
    ],
    "explanation": "Deterministic hooks that intercept and block or require approval for destructive queries provide guaranteed safety that prompt instructions cannot strictly enforce.\n• Nguyên tắc \"Human-in-the-loop\" và Kiểm soát tất định (Deterministic Controls): Khi một AI Agent có khả năng thực thi các tác vụ gây ảnh hưởng lớn đến hệ thống (như ghi/xóa cơ sở dữ liệu sản xuất), ta không bao giờ được tin cậy hoàn toàn vào Prompt hay khả năng tự nhận thức của mô hình (vì LLM luôn có xác suất xảy ra lỗi hoặc hiểu sai ngữ cảnh).\n• Giải pháp an toàn: Cách duy nhất để ngăn chặn triệt để là sử dụng mã lập trình truyền thống (deterministic code) đóng vai trò như một lớp trung gian (interceptor/hook). Lớp này sẽ chặn mọi câu lệnh database từ Agent, tự động phân tích cú pháp để chặn đứng các lệnh phá hủy dữ liệu (như DROP, DELETE diện rộng), hoặc bắt buộc phải gửi yêu cầu phê duyệt (human approval) đến quản trị viên trước khi thực thi thực tế.\nĐây là một câu hỏi thuộc mảng Bảo mật và Quản trị Agent (Agentic Security)"
  },
  {
    "id": 24,
    "section": "Claude APIs & Models",
    "text": "You are designing a Claude application that helps medical researchers analyze multi-step clinical case studies. The application must work through differential diagnoses by considering symptom patterns, weighing evidence across competing hypotheses, and showing intermediate reasoning steps before producing a final recommendation. The team is choosing among Claude's available model options. The model option best suited to this use case is...",
    "type": "single",
    "options": [
      "Zero-shot prompting alone with no model option adjustments, which keeps the application's configuration as simple as possible.",
      "Extended thinking, which lets the model reason through the differential diagnosis steps before producing the final recommendation.",
      "Fast mode, which prioritizes the lowest possible latency at the expense of reasoning depth on complex tasks.",
      "A smaller model with a tighter context window, which encourages the model to focus its limited capacity on the task."
    ],
    "correct": [
      1
    ],
    "explanation": "Extended thinking allows the model to output its intermediate reasoning steps, which is crucial for complex tasks like differential diagnoses before reaching a conclusion."
  },
  {
    "id": 25,
    "section": "Tools, MCP & Claude Code",
    "text": "You are setting up Claude Code for a new project repository. Your team has shared coding standards, preferred libraries, and project-specific context that every developer working on the repository should have available when they use Claude Code.\n\nHow would you set this up?",
    "type": "single",
    "options": [
      "Document the standards in a separate wiki page maintained outside the repository so the documentation stays decoupled from the source code.",
      "Configure Claude Code through environment variables that each developer sets on their own machine when they begin working in the repository.",
      "Initialize Claude Code in the repository and document the standards and project-specific context in a CLAUDE.md file at the repository root.",
      "Add the coding standards and project context to the repository's existing README file and direct developers to reference it when starting Claude Code sessions."
    ],
    "correct": [
      2
    ],
    "explanation": "Initializing configuration in a CLAUDE.md file at the repository root ensures all developers share the same coding standards and project context seamlessly."
  },
  {
    "id": 26,
    "section": "Prompt & Context Engineering",
    "text": "Your Claude application processes 50-page legal contracts and produces summaries with citation references back to the source. The team is debating whether to send each contract whole or split it into smaller pieces. The contracts fit within Claude's context window. Initial testing shows that whole-document processing produces summaries with stronger cross-section reasoning but occasionally drifts on citation accuracy in later sections. Chunked processing produces stronger citation accuracy per chunk but loses cross-section reasoning. The team has not decided which property matters more.\n\nHow would you guide the team's decision?",
    "type": "single",
    "options": [
      "Review the citation accuracy results from chunked processing and determine whether the loss of cross- section reasoning produces summaries that still meet the application's quality bar.",
      "Identify which property matters more for the application's actual use case and let that decision drive the chunking approach, then validate the choice against representative contracts.",
      "Examine the use cases where cross-section reasoning failures occur and assess whether whole- document processing meets the application's accuracy requirements across a representative sample of contracts.",
      "Assess the cost and latency implications of both approaches against the application's performance requirements before recommending which processing strategy to adopt."
    ],
    "correct": [
      1
    ],
    "explanation": "The decision should be driven by the actual use case and business requirements (whether cross-section reasoning or citation accuracy is more important), then validated.\nTrong thiết kế hệ thống AI, khi gặp phải sự đánh đổi (trade-off) bất khả kháng giữa hai thuộc tính chất lượng (ở đây là khả năng suy luận liên chéo văn bản vs độ chính xác của trích dẫn nguồn), bước đầu tiên và quan trọng nhất luôn là xác định thuộc tính nào mang lại giá trị cốt lõi hơn cho bài toán thực tế của người dùng cuối."
  },
  {
    "id": 27,
    "section": "Claude APIs & Models",
    "text": "Your Claude application makes high-volume API calls during business hours and very few calls overnight. The team is concerned about staying within rate limits during peak hours and wants to understand how the Claude API enforces those limits.\n\nHow would you proceed?",
    "type": "single",
    "options": [
      "Review the API documentation for streaming endpoints and evaluate whether migrating peak-hour calls to streaming reduces exposure to rate limit enforcement.",
      "Assess the average payload size of current API calls and consolidate requests where possible to reduce the total number of calls made during peak hours.",
      "Identify the rate limits, design the application to stay within them during peak hours, and use exponential backoff when limits are reached.",
      "Examine the peak-hour request patterns in your application logs and smooth traffic by distributing requests more evenly across the business-hours window."
    ],
    "correct": [
      2
    ],
    "explanation": "Standard API rate limit management involves tracking the limits, designing traffic to stay within them, and using exponential backoff when limits are hit.\n1. Xác định giới hạn (Identify): Tra cứu phân hạng tài khoản (Tier) trên hệ thống Anthropic để biết chính xác giới hạn RPM/TPM được áp dụng.\n2. Thiết kế ứng dụng (Design): Cài đặt các cơ chế điều tiết như Rate Limiter hoặc Token Bucket ở phía client nhằm chủ động kiểm soát lưu lượng không vượt ngưỡng trong khung giờ cao điểm.\n3. Xử lý lỗi thông minh (Exponential Backoff): Khi hệ thống trả về mã lỗi 429 (Rate Limit Exceeded), ứng dụng cần áp dụng thuật toán lũy tiến thời gian chờ (exponential backoff) trước khi tự động thử lại (retry) để tránh làm nghẽn thêm hệ thống"
  },
  {
    "id": 28,
    "section": "Claude APIs & Models",
    "text": "You are building a Claude application that processes 10,000 customer emails overnight to extract structured data. The work is non-interactive, runs once daily, and has a flexible completion window of several hours.\n\nWhich Claude API would you use?",
    "type": "single",
    "options": [
      "The Batch API, which is designed for non-interactive workloads with flexible completion windows.",
      "The streaming responses API to process each email and return partial results to a database as the model generates them.",
      "The real-time Messages API, processing the emails one at a time sequentially to ensure consistent ordering of results.",
      "The real-time Messages API with concurrent requests to process the emails as fast as possible during the overnight window."
    ],
    "correct": [
      0
    ],
    "explanation": "The Batch API provides lower costs and higher rate limits, making it the ideal choice for large, non-interactive workloads with flexible completion times."
  },
  {
    "id": 29,
    "section": "Claude APIs & Models",
    "text": "Your enterprise has a contract with AWS that requires Claude API calls to flow through Amazon Bedrock rather than the direct Anthropic API. Your team is building a new Claude application and is unfamiliar with this constraint.\n\nHow would you build the application?",
    "type": "single",
    "options": [
      "Build two parallel implementations of every call, one for the direct Anthropic API and one for Bedrock, and pick the faster one at runtime.",
      "B Build the application against the direct Anthropic API now and migrate to Bedrock in a follow-up release once the team has more experience with the Bedrock API.",
      "Configure the application to invoke Claude through the Bedrockcompatible API path while keeping the application's logic provider-agnostic.",
      "Build the application against the direct Anthropic API and ignore the contractual requirement to route Claude calls through Amazon Bedrock."
    ],
    "correct": [
      2
    ],
    "explanation": "Routing calls through the required Bedrock infrastructure ensures compliance with enterprise contracts while keeping the core application logic provider-agnostic."
  },
  {
    "id": 30,
    "section": "Agent & Workflow Architecture",
    "text": "You are designing an agent that handles a complex claim-processing workflow. Each claim moves through fact extraction, eligibility evaluation, and a decision step. The three subtasks have distinct success criteria, and some claims require iteration between fact extraction and eligibility evaluation before a decision can be reached.\n\nWhich agent pattern would you apply?",
    "type": "single",
    "options": [
      "A graph-based pattern that lets the agent move between subtasks based on the state of each claim, with each subtask evaluated against its own criteria.",
      "A streaming pattern that emits partial decisions as the agent processes each claim, refining the output until a final decision emerges from the stream.",
      "A single tool-use loop pattern that gives one agent access to all the tools needed for fact extraction, eligibility evaluation, and decision-making.",
      "A linear chain pattern that processes every claim through fact extraction, then eligibility evaluation, then decision, with no return paths between subtasks."
    ],
    "correct": [
      0
    ],
    "explanation": "A graph-based pattern allows for complex routing, separate evaluation criteria per step, and iterative cycles (like looping between extraction and eligibility).\nBản chất của Graph-based Pattern: Mẫu thiết kế Agent dựa trên cấu trúc đồ thị (như State Graph) cực kỳ phù hợp cho các quy trình làm việc phức tạp có tính chất vòng lặp (iteration) và rẽ nhánh không tuyến tính (non-linear)."
  },
  {
    "id": 31,
    "section": "Prompt & Context Engineering",
    "text": "You are explaining to a stakeholder why running the same Claude prompt twice can produce slightly different results. The stakeholder is concerned this means the application is broken.\n\nHow would you address the stakeholder's concern?",
    "type": "single",
    "options": [
      "Tell the stakeholder the variation is a bug that the team will fix in the next release of the application, then create a work ticket to fix the bug.",
      "Tell the stakeholder the variation comes from network latency and that switching to a faster network connection will produce more consistent results across runs.",
      "Explain that LLMs are non-deterministic by default due to sampling, and describe how the application handles this through validation, retries, or temperature adjustment.",
      "Tell the stakeholder the variation is caused by Claude being updated continuously by Anthropic, and that switching to a fixed model snapshot will eliminate the variation entirely."
    ],
    "correct": [
      2
    ],
    "explanation": "LLMs are inherently non-deterministic due to token sampling. It is important to explain this natural variance and how the system mitigates it."
  },
  {
    "id": 32,
    "section": "Tools, MCP & Claude Code",
    "text": "You are implementing a custom tool for your Claude agent. The tool needs to interact with an external pricing service that returns product data.\n\nWhich of the following best practices would you apply as you develop this tool?",
    "type": "single",
    "options": [
      "Omit the tool description and let the model infer when to use the tool based on the tool's name and the rest of the prompt context.",
      "Define the tool with a loose schema and let the model interpret the inputs flexibly on each call the agent makes.",
      "Implement the tool with no error handling and let the agent loop catch failures whenever the pricing service returns an error during operation.",
      "Define the tool with a clear schema, write a precise description for when to call it, and handle pricing service errors explicitly."
    ],
    "correct": [
      3
    ],
    "explanation": "Custom tools require clear schemas, precise descriptions for the model to know when to use them, and robust error handling for external service failures."
  },
  {
    "id": 33,
    "section": "Prompt & Context Engineering",
    "text": "Your Claude application has multi-step workflows where each step's output is needed only briefly before the agent moves on. The cumulative tool output is filling the context window with content that is no longer relevant.\n\nHow would you handle the accumulating tool output?",
    "type": "single",
    "options": [
      "Apply tool output pruning to remove tool outputs that are no longer needed by later steps in the workflow",
      "Apply prompt caching to the accumulated tool outputs so the application does not re-pay for the older content on each subsequent step.",
      "Switch to a smaller Claude model that processes context more efficiently and treat any quality loss as a tradeoff for the cost reduction.",
      "Keep every tool output in the context indefinitely so the agent has the full record of every step it has executed during the workflow."
    ],
    "correct": [
      0
    ],
    "explanation": "Pruning removes obsolete tool outputs from the context window, preventing it from overflowing and keeping the agent focused on the current task."
  },
  {
    "id": 34,
    "section": "Tools, MCP & Claude Code",
    "text": "You are setting up the configuration management approach for a new Claude Code project. Your team will use CLAUDE.md files and settings.json files to control behavior, and you want to make sure changes are tracked and reviewable. The configuration management approach would...",
    "type": "single",
    "options": [
      "Duplicate CLAUDE.md and settings.json files in multiple repositories to provide redundancy, on the grounds that a single source of truth is risky for project configuration.",
      "Version-control CLAUDE.md and settings.json files in a separate repository from the project's source code, so configuration evolves independently from the application code over time.",
      "Version-control CLAUDE.md alongside the project's source code and settings.json files in a separate repository from the project's source code.",
      "Version-control CLAUDE.md and settings.json files alongside the project's source code, with changes reviewed through standard pull request workflows the team applies"
    ],
    "correct": [
      3
    ],
    "explanation": "Configuration files represent application state and rules. They should be version-controlled alongside the source code and undergo standard code review.\nQuy trình chuẩn cho cả nhóm: Để đảm bảo toàn bộ thành viên trong nhóm phát triển đều nhận được cùng một cấu hình cơ sở (baseline) đồng nhất, các tệp này cần được lưu trữ và theo dõi phiên bản bằng Git ngay bên trong kho lưu trữ mã nguồn của dự án (alongside the project's source code). Bất kỳ thay đổi nào đối với cấu hình AI cũng cần phải đi qua quy trình kiểm duyệt chuẩn như Pull Request (PR) giống như mã nguồn thông thường để đảm bảo tính an toàn và minh bạch"
  },
  {
    "id": 35,
    "section": "Security & Guardrails",
    "text": "You are designing a Claude application that processes user-submitted text. Some of that text could include sensitive information such as account numbers or passwords that the application should not send to Claude.\n\nHow would you design the application",
    "type": "single",
    "options": [
      "Define the application boundary explicitly, identify what content can leave the boundary for Claude, and add filtering or redaction at the boundary.",
      "B Add a prompt instruction in the system prompt specifying the categories of sensitive information Claude should disregard when processing user-submitted text.",
      "Log all user-submitted text before it is sent to Claude and review the logs periodically to identify whether sensitive information is reaching the model.",
      "Apply filtering at the boundary for the most commonly observed sensitive data patterns and expand coverage to additional patterns based on findings from production monitoring."
    ],
    "correct": [
      0
    ],
    "explanation": "Filtering or redacting sensitive data at the application boundary is a necessary security control to guarantee that PII or secrets never reach external APIs."
  },
  {
    "id": 36,
    "section": "Tools, MCP & Claude Code",
    "text": "Your Claude agent has too many tools, and many of them have overlapping functionality. The agent often picks an inappropriate tool when several could plausibly handle a request.\n\nHow would you address the tool selection problem?",
    "type": "single",
    "options": [
      "Add more tools to cover every variation of the requests the agent handles, on the grounds that more tools give the agent more accurate options to choose from.",
      "Remove all tools and rely on the agent's general capability instead, with the application losing the workflows that previously relied on tools.",
      "Add detailed examples to each tool's description so the agent can match incoming requests to the right tool by example, treating the examples as the team's selection mechanism.",
      "Restructure the tool set by consolidating overlapping tools, removing unused tools, and clarifying tool descriptions so each tool has a distinct purpose."
    ],
    "correct": [
      3
    ],
    "explanation": "Consolidating overlapping tools and writing distinct, clear descriptions helps the model accurately select the correct tool without ambiguity."
  },
  {
    "id": 37,
    "section": "Prompt & Context Engineering",
    "text": "Your Claude application requests structured JSON output from the model. Most of the time the JSON is well- formed, but occasionally Claude returns malformed JSON that breaks downstream processing.\n\nHow would you handle the malformed output?",
    "type": "single",
    "options": [
      "Manually inspect every response before downstream processing so a human reviewer catches any malformed JSON before the application passes the response to downstream systems.",
      "Add output validation that parses Claude's response against the expected schema and treats malformed output as a recognized error path with retry or fallback handling.",
      "Switch to free-form text output so the application no longer depends on JSON parsing for any of the responses it sends to downstream systems during normal operation.",
      "Retry the same request repeatedly until valid JSON appears in the model's response, with the retry loop adding delay to the application's response time on affected requests."
    ],
    "correct": [
      1
    ],
    "explanation": "Output validation catches malformed JSON, and treating it as a recognized error path allows the application to gracefully retry or fall back instead of crashing."
  },
  {
    "id": 38,
    "section": "Prompt & Context Engineering",
    "text": "A Claude application is producing outputs that drift away from the expected JSON format after several conversation turns. The first few turns produce correctly formatted output, but later turns gradually lose structure.\n\nHow would you address the drift?",
    "type": "single",
    "options": [
      "Identify the failure mode as format drift, examine how the conversation context evolves over turns, and address the drift through context management or output validation",
      "Truncate every response to the first few characters, validate that the truncated output matches the expected JSON structure, and log any mismatches for review.",
      "Restart the application after every turn and monitor whether the format remains consistent across subsequent interactions.",
      "Switch to a smaller Claude model and re-test the application to determine whether the drift persists across conversation turns."
    ],
    "correct": [
      0
    ],
    "explanation": "Format drift is a known LLM failure mode over long contexts. It should be explicitly identified and addressed via context management or strict output validation."
  },
  {
    "id": 39,
    "section": "Claude APIs & Models",
    "text": "Your Claude application's token costs have grown faster than expected. The team has not been tracking token usage by feature, so the team cannot identify which features are driving cost. The team is debating how to respond.\n\nHow would you respond?",
    "type": "single",
    "options": [
      "Tell the team that cost growth is unavoidable as the application scales and that no investigation will change the trajectory of the application's cost over the next several quarters.",
      "Switch every feature to the smallest model to cut cost broadly across the application during normal operation.",
      "Reduce token usage uniformly across all features by half, applying the cut evenly across the application during normal operation.",
      "Add token usage tracking by feature to the application's logging so the team can identify which features drive cost before recommending changes."
    ],
    "correct": [
      3
    ],
    "explanation": "Without granular tracking, cost drivers are invisible. Adding feature-level token tracking is the required first step to understand and manage costs effectively."
  },
  {
    "id": 40,
    "section": "Claude APIs & Models",
    "text": "You maintain a Claude application that uses Claude Sonnet 4.5 across several production workflows. Anthropic released Claude Sonnet 4.7, which your evaluation suite shows performing 8% better on your highest-volume task. However, this version produces different output formatting on two of your structured- extraction prompts that downstream consumers parse with regex-based code. To roll out the upgrade, you would...",
    "type": "single",
    "options": [
      "Adjust the prompts to constrain output format, re-run evaluations against the expected parsing-layer schema, then roll the model out with a feature flag and the option to revert per workflow.",
      "Switch the model identifier in the application's configuration to the new model, then monitor production for parsing failures to be fixed as failures surface.",
      "Rewrite the downstream parsing code to accept a wider range of output formats to ensure the application is resilient to future model upgrades without requiring prompt changes.",
      "Keep the older model in production to preserve the fragile parsing layer that may risk breaking with any model change."
    ],
    "correct": [
      0
    ],
    "explanation": "Adjusting prompts, re-evaluating the output against the downstream schema, and using feature flags ensures a safe transition to a new model version."
  },
  {
    "id": 41,
    "section": "Agent & Workflow Architecture",
    "text": "You are reviewing an architectural diagram for a Claude-powered travel-booking system. The diagram shows a top-level component that interprets user requests and three subordinate components that handle flights, hotels, and ground transportation. The top-level component is responsible for routing each request, sequencing the subordinate components, and reconciling their outputs into a final itinerary. The diagram also shows that each subordinate component has its own tool list and own short conversation history that is not shared with the others.\n\nWhich architectural pattern does this diagram most closely describe?",
    "type": "single",
    "options": [
      "A manager and supervisor pattern with isolated context per subagent, where the top-level agent coordinates specialized subagents that each maintain their own conversation history and tool list.",
      "A manager and supervisor pattern with shared context, where the top-level agent and the subagents all share a single conversation history that grows as the request flows through the system.",
      "A pipeline pattern, where each component processes the user request in sequence and passes the full conversation history along with the request to the next component in the pipeline.",
      "A retrieval-augmented pattern, where the top-level component retrieves relevant context from the subordinate components' indexed data stores before generating each response."
    ],
    "correct": [
      0
    ],
    "explanation": "The manager/supervisor pattern with isolated context coordinates specialized subagents that each maintain their own independent history and tools."
  },
  {
    "id": 42,
    "section": "Claude APIs & Models",
    "text": "You are integrating Claude into an application written in Python. The Claude SDK provides a Python client that wraps the underlying REST API.\n\nHow would you integrate the SDK?",
    "type": "single",
    "options": [
      "Call the REST API directly with raw HTTP requests so the application avoids the SDK's abstraction between the application code and the API.",
      "Use the Claude Python SDK and let it handle authentication, retries, and response parsing through its standard documented patterns for Python integrations.",
      "Use a different LLM provider's SDK and translate the responses into Claude's API shape so the application can switch providers in the future.",
      "Skip the SDK and embed Claude calls in shell commands invoked from Python, so that the application runs the calls outside the main Python process."
    ],
    "correct": [
      1
    ],
    "explanation": "Using the official SDK is a best practice as it abstracts away complex boilerplate like authentication, retries, and response parsing"
  },
  {
    "id": 43,
    "section": "Claude APIs & Models",
    "text": "A new Claude model release includes performance improvements for several reasoning tasks but has changed the format of its responses to system prompts that use multi-section instructions. Your application uses multi- section system prompts heavily. Initial evaluation on the application's actual workload shows the new model performs 8 percent better on reasoning tasks but produces malformed output on roughly 3 percent of requests because of the format change. The team is debating whether to upgrade.\n\nHow would you decide?",
    "type": "single",
    "options": [
      "Upgrade immediately, because the 8 percent reasoning improvement outweighs the 3 percent malformed output rate across the application's typical request distribution.",
      "Adapt the application's system prompt to the new model's format expectations and reevaluate, then upgrade only if the adapted prompt eliminates the malformed output while preserving the reasoning improvements.",
      "Upgrade and add a downstream validation step that catches the 3 percent malformed output before it reaches users, treating the validation step as the team's mitigation for the format change.",
      "Stay on the previous model permanently to avoid the malformed output rate and any future format changes that subsequent model releases might introduce in the application."
    ],
    "correct": [
      1
    ],
    "explanation": "Adapting the prompt to align with the new model's formatting allows the application to benefit from reasoning improvements without breaking downstream parsers."
  },
  {
    "id": 44,
    "section": "Prompt & Context Engineering",
    "text": "You are starting a new Claude application and have a small set of well-labeled examples that demonstrate the desired output format. You want to use these examples to guide Claude's behavior.\n\nHow would you guide the application's behavior?",
    "type": "single",
    "options": [
      "Use multi-shot prompting by including the labeled examples in the prompt so Claude can match the desired output format on each request",
      "Use zero-shot prompting and rely on the model's general capability to produce the desired output format consistently across all incoming requests.",
      "Embed the examples in a database and retrieve them at runtime as reference material for the team.",
      "Train a custom model on the labeled examples before deployment so that the application does not need to include the examples in any prompt during operation."
    ],
    "correct": [
      0
    ],
    "explanation": "Multi-shot (few-shot) prompting involves providing labeled examples in the prompt, which is the most effective way to guide an LLM to a specific output format.\nHiệu quả của Multi-shot (Few-shot) Prompting: Anthropic khẳng định việc đưa các ví dụ mẫu trực tiếp vào prompt là một trong những cách đáng tin cậy nhất để định hình cấu trúc, định dạng và tông giọng đầu ra của Claude. Chỉ cần từ 2 đến 4 ví dụ thực tế được bao bọc rõ ràng trong các thẻ XML (như <example>...</example>), mô hình sẽ nhanh chóng nắm bắt và áp dụng chính xác cho các yêu cầu tiếp"
  },
  {
    "id": 45,
    "section": "Testing & Operations",
    "text": "Your Claude application is producing inconsistent outputs for similar inputs, even when using the same model and prompt. You want to debug the issue systematically. Your debugging approach would...",
    "type": "single",
    "options": [
      "Lower the model's temperature and re-run the inconsistent inputs to determine whether the parameter change reduces output variability across runs.",
      "Retry every request that produces an unexpected output and log the results to identify whether repeated calls converge on a consistent response pattern.",
      "Assume inconsistent outputs reflect normal LLM non-determinism and document the variability as an accepted characteristic of the application's behavior.",
      "Capture full traces of input, system prompt, user messages, model output, and parameters, then analyze the differences between consistent and inconsistent runs."
    ],
    "correct": [
      3
    ],
    "explanation": "Systematic debugging requires full traces of inputs, prompts, outputs, and parameters to identify exactly what conditions lead to inconsistent behavior."
  },
  {
    "id": 46,
    "section": "Tools, MCP & Claude Code",
    "text": "Your team uses Claude Code across multiple repositories. You want the team's rules and general coding standards to apply to all repositories, and other rules to apply only to specific repositories. The team is currently duplicating instructions across every repository's CLAUDE.md file.\n\nHow would you address this?",
    "type": "single",
    "options": [
      "Move all instructions to a separate documentation site that developers consult during Claude Code sessions across all repositories.",
      "Use a CLAUDE.md hierarchy that scopes general standards broadly and project-specific context within each repository's local CLAUDE.md.",
      "Stop using CLAUDE.md altogether and ask each developer to configure Claude Code manually for each project they work on.",
      "Use a single repository's CLAUDE.md as the central source of truth and link to it from every other repository's CLAUDE.md file."
    ],
    "correct": [
      1
    ],
    "explanation": "A hierarchical CLAUDE.md setup applies global rules organization-wide while allowing specific repositories to define their own local context and rules."
  },
  {
    "id": 47,
    "section": "Claude APIs & Models",
    "text": "The team is debating whether to integrate with the Claude API directly or through a thirdparty abstraction layer that supports multiple LLM providers. The team has identified that all current and projected use cases run on Claude, no internal customer has requested LLM portability, and the team's product roadmap does not mention multi-provider support over the next two years. The third-party abstraction would add roughly 15 percent overhead in code complexity and introduce one additional dependency.\n\nWhich integration approach would you recommend?",
    "type": "single",
    "options": [
      "The third-party abstraction layer, on the grounds that multiprovider support is valuable for any application as a matter of long-term flexibility across vendors.",
      "Both integration paths in parallel, where the application uses each path on different runs to compare which performs better in production over time.",
      "A custom multi-provider abstraction layer the team builds inhouse so that the team controls every part of the abstraction the application uses for its API calls.",
      "Direct integration with Claude through its SDK, because no multi-provider need exists and abstraction would add complexity that does not pay off."
    ],
    "correct": [
      3
    ],
    "explanation": "If there is no business need for multi-provider support, direct SDK integration avoids the unnecessary maintenance overhead and complexity of a custom abstraction layer."
  },
  {
    "id": 48,
    "section": "Prompt & Context Engineering",
    "text": "Your Claude application has been running for several conversation turns, and you notice the model occasionally references information that was discussed many turns ago but is no longer relevant. You suspect context drift is causing the model to weight stale content too heavily.\n\nHow would you address the drift?",
    "type": "single",
    "options": [
      "Increase the context window size so all turns of the conversation remain visible to the model in full detail.",
      "Reset the conversation after every turn so the model loses all prior turns when generating a response.",
      "Apply compaction to summarize older portions of the conversation so the gist remains while the specifics carry less weight.",
      "Truncate the conversation so the model sees only the most recent turn during each subsequent response."
    ],
    "correct": [
      2
    ],
    "explanation": "Context compaction summarizes older turns, retaining the necessary gist while preventing stale details from dominating the model's attention."
  },
  {
    "id": 49,
    "section": "Tools, MCP & Claude Code",
    "text": "Your Claude application uses tool calling to fetch patient data and generate summary reports. The flow occasionally fails because the model returns a tool_use block that references arguments not present in the schema, and your application code does not handle this case gracefully.\n\nHow would you address this?",
    "type": "single",
    "options": [
      "Validate the tool_use block's arguments against the tool schema before dispatching the tool and handle invalid arguments as a recognized error path.",
      "Log invalid tool_use blocks when they occur and allow the tool dispatch to proceed, relying on the tool's own error handling to surface failures back to the application.",
      "Retry the same request repeatedly until the model returns a valid tool_use block that matches the schema as expected.",
      "Stop using tool calling entirely and replace tools with prompted text generation that asks the model to describe what it would do."
    ],
    "correct": [
      0
    ],
    "explanation": "Pre-dispatch validation catches hallucinated tool arguments early, allowing the application to handle the error gracefully or trigger a retry."
  },
  {
    "id": 50,
    "section": "Claude APIs & Models",
    "text": "You are deciding between deploying a Claude-powered agent on Anthropic's hosted infrastructure or self- hosting under a \"bring your own cloud\" model in your own AWS account. The agent processes customer data subject to your enterprise's data residency policies, but the team wants to ship quickly and avoid managing infrastructure.\n\nWhich deployment model would you recommend?",
    "type": "single",
    "options": [
      "Self-hosting under BYOC for an initial pilot, then evaluating whether to migrate to Anthropic-hosted infrastructure once the agent's data-handling patterns are better understood.",
      "Deploying on Anthropic-hosted infrastructure while the team drafts a request to update the enterprise data residency policy to accommodate hosted AI deployments.",
      "Self-hosting under BYOC to satisfy the data residency requirement, while working with the infrastructure team to reduce the operational overhead of managing the deployment.",
      "Deploying on Anthropic-hosted infrastructure to meet the team's shipping timeline, and flagging the data residency requirement for a follow-up compliance review after launch."
    ],
    "correct": [
      2
    ],
    "explanation": "Self-hosting (BYOC) is the only option that strictly satisfies enterprise data residency policies, while working with infrastructure teams mitigates operational overhead."
  },
  {
    "id": 51,
    "section": "Prompt & Context Engineering",
    "text": "A teammate has asked why your Claude application sometimes produces a response that includes the prompt text repeated back, and other times produces a response with the prompt text rephrased. They suspect a bug in the application's request construction.\n\nHow would you respond?",
    "type": "single",
    "options": [
      "Tell the teammate that the variation depends on which Claude model serves the request, and recommend pinning the application to a single model version to make the output behavior consistent.",
      "Explain that LLMs generate output token by token, and variation in how prompt content appears in output is a property of generation, not a bug in request construction.",
      "Confirm that the variation is a bug in the application's request construction and start investigating which part of the application is producing the inconsistent prompt text.",
      "Tell the teammate that the variation is caused by the application sending two different prompts on different runs and propose a code change that pins the system prompt to a single version."
    ],
    "correct": [
      1
    ],
    "explanation": "LLMs generate output token by token; slight variations in how prompt text is rephrased or repeated are inherent to non-deterministic sampling, not a request construction bug."
  },
  {
    "id": 52,
    "section": "Claude APIs & Models",
    "text": "You are building a Claude application that needs to deliver model output to end users as it is generated, instead of waiting for the full response to complete. The Claude API mechanism you would use is...",
    "type": "single",
    "options": [
      "Structured JSON output, which delivers responses only after the model has finalized the JSON shape across the entire response.",
      "Streaming responses, which deliver tokens incrementally as the model generates them so users see output progressively.",
      "The Batch API, which delivers full responses after a delay suitable for non-interactive workloads.",
      "Prompt caching, which speeds up the cost profile of future requests and does not affect the delivery timing of the first response."
    ],
    "correct": [
      1
    ],
    "explanation": "Streaming responses deliver tokens incrementally as the model generates them, allowing end users to see the output progressively instead of waiting for the full completion."
  },
  {
    "id": 53,
    "section": "Agent & Workflow Architecture",
    "text": "You are designing an agent that processes vendor invoices. The work involves a small number of well- understood steps, but occasionally an invoice arrives in an unexpected format that requires the system to decide between rerouting, requesting clarification, or flagging for human review. The most appropriate architecture for this system is...",
    "type": "single",
    "options": [
      "A fully autonomous agent that handles every invoice from start to finish across all formats.",
      "A manager agent that delegates each step of standard invoice processing to a dedicated subagent, with a separate subagent handling each unexpected format.",
      "A single large prompt that processes every incoming invoice, both standard and unexpected, in one model call.",
      "A workflow for the standard path with an agent invoked at the decision point for unexpected formats."
    ],
    "correct": [
      3
    ],
    "explanation": "A workflow for the standard path with an agent invoked at decision points handles well-understood steps efficiently while retaining flexibility for unexpected formats."
  },
  {
    "id": 54,
    "section": "Agent & Workflow Architecture",
    "text": "Your agent is processing tasks that take 30 to 60 minutes to complete. Each task has welldefined intermediate checkpoints, and the team wants the agent to be able to resume from the most recent checkpoint if a process is interrupted.\n\nHow would you implement this resumability?",
    "type": "single",
    "options": [
      "Increase the agent's timeout to several hours so that interruptions become rare enough to ignore in practice.",
      "Apply a checkpointing pattern that persists the agent's intermediate state and reloads that state when resuming an interrupted task",
      "Run two copies of the agent in parallel for every task and use whichever one finishes first as the source of truth.",
      "Restart the task from the beginning whenever a process is interrupted."
    ],
    "correct": [
      1
    ],
    "explanation": "Applying a checkpointing pattern persists intermediate state, allowing the system to reload and resume interrupted tasks without starting over."
  },
  {
    "id": 55,
    "section": "Tools, MCP & Claude Code",
    "text": "The team is debating whether to build a new capability as a custom tool or to use an existing built-in tool that nearly covers the use case but lacks one specific feature.\n\nHow would you decide?",
    "type": "single",
    "options": [
      "A Evaluate whether the missing feature can be addressed by extending the built-in tool or warrants a custom tool, then choose accordingly.",
      "Identify whether the team has previously built similar custom tools and use those precedents to determine which approach is more consistent with the existing codebase.",
      "Examine the custom tool option by scoping the implementation effort and determining whether the additional flexibility justifies the development and maintenance cost.",
      "Review the built-in tool's documentation and assess whether its existing capabilities are sufficient to cover the use case without any modification or extension."
    ],
    "correct": [
      0
    ],
    "explanation": "Evaluating whether to extend a built-in tool or build a custom one ensures the development and maintenance effort matches the complexity of the missing feature."
  },
  {
    "id": 56,
    "section": "Security & Guardrails",
    "text": "Your Claude application's API keys are stored in a secrets manager. The team is debating whether the same key should be used in development, staging, and production environments.\n\nHow would you handle the keys across environments?",
    "type": "single",
    "options": [
      "Use distinct keys for each environment so a compromise in one environment does not affect the others during normal operation across the application's lifecycle.",
      "Rotate the same key across environments at random intervals on the grounds that random rotation provides isolation between environments without requiring distinct keys.",
      "Use the same key across all environments for simplicity and treat the propagation of any compromise as a known operational tradeoff for the team's key management approach.",
      "Use a single development key everywhere on the grounds that production keys are too risky to deploy across the application's three environments during normal operation."
    ],
    "correct": [
      0
    ],
    "explanation": "Using distinct API keys for each environment ensures that a compromise in a lower environment (like development) does not expose production data or services."
  },
  {
    "id": 57,
    "section": "Claude APIs & Models",
    "text": "The Anthropic API deprecated a request parameter that your Claude application uses in approximately 40 places across the codebase. The deprecation notice gives a six-month window before the parameter is removed and recommends a replacement parameter with slightly different semantics. You would respond to the deprecation by...",
    "type": "single",
    "options": [
      "Migrating all 40 call sites in a single change near the removal date to ensure the deprecated parameter continues to work as long as possible.",
      "Keeping the deprecated parameter in place while writing a wrapper function around it to insulate the rest of the codebase from the eventual change.",
      "Adding regression tests to cover the parameter's behavior, then migrating call sites in batches that you validate against regression tests.",
      "Swapping all 40 call sites in a single change right away to prevent drawn-out migration work that will delay ongoing functioning."
    ],
    "correct": [
      2
    ],
    "explanation": "Adding regression tests and migrating in batches allows the team to safely validate the semantic differences of the replacement parameter without risking widespread breakage."
  },
  {
    "id": 58,
    "section": "Security & Guardrails",
    "text": "You are setting up a Claude application that requires API keys for several external services.\n\nWhat is the best way to store the keys?",
    "type": "single",
    "options": [
      "Put the keys in the application's configuration file and check the configuration file into the team's repository alongside the rest of the source code.",
      "Store the keys in a secrets manager or environment-specific configuration that is not checked into source code, and load them at runtime.",
      "Use a single shared key across all external services, so any developer working on the application can find the keys easily during development.",
      "Email the keys to each developer as needed and have each developer paste the keys into their local environment when they begin working on the application's code."
    ],
    "correct": [
      1
    ],
    "explanation": "Storing API keys in a secure secrets manager or environment variables prevents sensitive credentials from being exposed in source code repositories."
  },
  {
    "id": 59,
    "section": "Claude APIs & Models",
    "text": "You are building a Claude application that needs to maintain a persistent connection to a service that streams real-time updates. The team is unsure what communication pattern to use.\n\nWhich communication pattern would you use?",
    "type": "single",
    "options": [
      "Repeated short-lived HTTP polling requests, where the application opens a new HTTP connection each time it checks for updates.",
      "A WebSocket, because WebSockets are designed for bidirectional, persistent, real-time communication between the client and the streaming service.",
      "A single long HTTP request the server holds open indefinitely, with no standard WebSocket framing on the connection.",
      "File-based communication where the service writes new updates to disk and the application polls the file system for changes."
    ],
    "correct": [
      1
    ],
    "explanation": "WebSockets are designed specifically for persistent, bidirectional, and real-time communication between a client and a streaming service."
  },
  {
    "id": 60,
    "section": "Tools, MCP & Claude Code",
    "text": "You are building an agent that needs to call several internal APIs and a database in a structured, repeatable way. Your team has decided to use the Claude Agent SDK rather than build a custom loop. You are setting up the agent's tool definitions and execution loop.\n\nHow would you set up the tools and execution loop?",
    "type": "single",
    "options": [
      "Use the SDK's tool interface and let the SDK handle the loop, dispatch, and history",
      "Call the Messages API directly and let the model format its tool calls in plain text.",
      "Use the SDK's tool interface and loop, with conversation history stored in a separate team database.",
      "Use the SDK's tool interface and write the loop and history layer in the team's own code."
    ],
    "correct": [
      0
    ],
    "explanation": "Using the SDK's built-in tool interface allows the SDK to natively handle the execution loop, tool dispatching, and conversation history management."
  },
  {
    "id": 61,
    "section": "Prompt & Context Engineering",
    "text": "Your agent makes 10 to 15 tool calls per task, and you have noticed it sometimes loses track of earlier results by the time it reaches later steps. The agent's context window is large enough to hold all the messages, but the relevant information appears to get buried as the conversation grows.\n\nHow would you address this?",
    "type": "single",
    "options": [
      "Switch to a different agentic framework that advertises automatic context-window management as a built-in feature.",
      "Reduce the number of tool calls per task by combining several existing tools into larger, multi-purpose tools.",
      "Increase the context window further so all tool outputs from every prior step remain in full detail throughout the task.",
      "Apply a context-management pattern that summarizes or prunes older tool outputs while preserving the active task state."
    ],
    "correct": [
      3
    ],
    "explanation": "Context-management patterns, such as summarizing or pruning older tool outputs, preserve the active task state and prevent relevant information from getting buried"
  },
  {
    "id": 62,
    "section": "Claude APIs & Models",
    "text": "A teammate has asked how the Claude SDK handles transient API errors, such as a temporary network issue or a brief rate-limit response. They want to know whether the application code needs to handle every transient error or whether the SDK provides any default behavior.\n\nHow would you describe the SDK's default behavior?",
    "type": "single",
    "options": [
      "The SDK provides default retry behavior for transient errors up to a fixed number of attempts, and this behavior is not configurable.",
      "The SDK provides default retry behavior for network errors but surfaces rate-limit responses directly to the application code, which must implement its own retry logic for those cases.",
      "The SDK logs transient errors to a default error stream and continues execution without retrying, leaving the application code responsible for detecting and responding to failed calls.",
      "The SDK provides default retry behavior for many transient errors, and the application code can configure or extend that behavior as needed."
    ],
    "correct": [
      3
    ],
    "explanation": "The Claude SDK provides configurable default retry behavior for transient errors like network issues and rate limits, saving developers from writing custom retry logic from scratch."
  },
  {
    "id": 63,
    "section": "Prompt & Context Engineering",
    "text": "Your Claude application's outputs are inconsistent in format. The team's instructions are scattered across the system prompt and user messages, with some instructions stated only once and others repeated.\n\nHow would you fix the inconsistency?",
    "type": "single",
    "options": [
      "Move all instructions into the user message so the application's behavior is controlled at the input point.",
      "Consolidate behavioral and format instructions in the system prompt and keep user messages focused on the user's input.",
      "Place each instruction wherever the developer who first wrote it found most natural, retaining the original intent.",
      "Repeat all instructions in both the system prompt and the user message so the model sees each instruction more than once."
    ],
    "correct": [
      1
    ],
    "explanation": "Consolidating all behavioral and formatting instructions into the system prompt ensures consistent model behavior and separates instructions from dynamic user inputs."
  },
  {
    "id": 64,
    "section": "Prompt & Context Engineering",
    "text": "You are setting up a Claude application that will run a mix of multi-turn conversations and one-off requests. You want to use caching techniques to reduce token costs where they apply. A teammate suggests caching the model's output as well, so the application does not have to make duplicate Claude calls when similar queries arrive. You would apply prompt caching to...",
    "type": "single",
    "options": [
      "Nothing, because prompt caching does not affect cost in any application that mixes multiturn conversations and one-off requests in a single deployment.",
      "The model's output, treating the response from each request as cacheable content the application can return on similar future queries.",
      "Only the user's input portion of each request because user input is the part of the prompt that varies the most across the application's normal operation.",
      "The static portions of prompts that are repeated across requests, such as system prompts, instructions, or shared context."
    ],
    "correct": [
      3
    ],
    "explanation": "Prompt caching is most effective for static, repeated portions of a prompt, such as system prompts and shared context, reducing costs across multiple requests."
  },
  {
    "id": 65,
    "section": "Prompt & Context Engineering",
    "text": "You are writing a system prompt for a Claude application that needs to produce output in a specific JSON shape. The downstream system will reject any output that does not match the schema. Your prompt would need to...",
    "type": "single",
    "options": [
      "Instruct Claude to use whichever output format it considers most appropriate for each request the application handles.",
      "Instruct Claude to return JSON sometimes and free text other times so the application's output captures both formats",
      "Omit any reference to the format and rely on a post-processing step in the application to reshape Claude's output.",
      "Include explicit constraints describing the required JSON schema and an instruction to produce only output matching that schema."
    ],
    "correct": [
      3
    ],
    "explanation": "Explicit constraints and strict instructions in the prompt are required to ensure the model produces only the specified JSON schema without conversational filler."
  },
  {
    "id": 66,
    "section": "Security & Guardrails",
    "text": "A teammate is reviewing the team's threat model for a Claude application and has asked you to identify the categories of AI-specific threats that the model should cover. The teammate has already listed traditional web application threats and wants to know what additional categories apply to a Claude application.\n\nWhich AI-specific threat categories would you add?",
    "type": "single",
    "options": [
      "Cross-site scripting and SQL injection, because these traditional web application threats apply with equal weight to any application that uses Claude in any way.",
      "Network-level denial of service and physical infrastructure attacks, because these categories cover the threats most likely to affect any Claude application in production.",
      "Prompt injection, data leakage from prompts or context, jailbreak attempts, and unsafe model output that bypasses application controls.",
      "Supply chain attacks on the Claude SDK because the SDK itself is the only point of vulnerability that a Claude application introduces beyond traditional web application threats."
    ],
    "correct": [
      2
    ],
    "explanation": "AI-specific threats include prompt injection, context data leakage, jailbreaks, and unsafe outputs, which go beyond traditional web application vulnerabilities."
  },
  {
    "id": 67,
    "section": "Testing & Operations",
    "text": "Your Claude application returns confident-sounding answers, but occasionally those answers contain factual errors that downstream systems treat as ground truth. The team is concerned about the application's confidence-versus-accuracy gap.\n\nHow would you address the gap?",
    "type": "single",
    "options": [
      "Lower the model's temperature so the model's responses sound less confident and downstream systems are less likely to treat the responses as ground truth in normal operation.",
      "Apply skepticism toward confident output by adding validation steps, sourcing requirements, or confidence calibration before treating outputs as ground truth.",
      "Reject every response the application produces until a manual accuracy review is conducted on each response by a human reviewer before any downstream system uses it.",
      "Add a disclaimer to every output telling users to verify the accuracy of the output and treat the disclaimer as the primary mechanism for managing the confidence-versus-accuracy gap"
    ],
    "correct": [
      1
    ],
    "explanation": "Adding validation steps, sourcing requirements, or confidence calibration mitigates the risk of the model producing confident but factually incorrect outputs (hallucinations)."
  },
  {
    "id": 68,
    "section": "Testing & Operations",
    "text": "You are setting up a CI/CD pipeline for a new Claude application. The pipeline needs to run automated checks on every pull request before code can be merged. The CI/CD checks would include...",
    "type": "single",
    "options": [
      "Automated tests of the Claude integration, linting, and any other standard quality gates the team applies to its other services.",
      "A full end-to-end production deployment on every pull request to catch all possible issues before any code is merged into the main branch.",
      "Automated tests of the Claude integration only, with linting handled separately during local development on each developer's machine.",
      "Automated linting and security scanning, with Claude integration testing handled manually during pre- release verification by a designated reviewer."
    ],
    "correct": [
      0
    ],
    "explanation": "Automated tests for the Claude integration along with standard linting ensure that LLM-specific logic and overall code quality are verified on every pull request."
  },
  {
    "id": 69,
    "section": "Tools, MCP & Claude Code",
    "text": "Your team is choosing how to add a capability to a Claude application. You want to apply the appropriate option, whether built-in tool, custom tool, Skill, or MCP server, based on the use case. You would choose the option that...",
    "type": "single",
    "options": [
      "Is the most familiar to the team based on prior experience with similar capabilities.",
      "Is the newest available option among built-in tools, custom tools, Skills, and MCP servers.",
      "Is the easiest to build given the team's current development tools and workflows.",
      "Matches the use case's scope, reuse needs, and integration context."
    ],
    "correct": [
      3
    ],
    "explanation": "Choosing the right extension mechanism depends on the use case's scope, the need for cross-team reuse, and the specific integration context."
  },
  {
    "id": 70,
    "section": "Claude APIs & Models",
    "text": "A teammate has asked you to explain why the team's Claude application is billed for output tokens at a different rate than input tokens. They had assumed the rate was the same for both.\n\nHow would you explain the difference?",
    "type": "single",
    "options": [
      "Output tokens are typically billed at the same rate as input tokens, and the apparent rate difference is a billing error to report to Anthropic",
      "Output tokens are typically billed at a lower rate than input tokens, because output tokens are cheaper to produce than input tokens are to process.",
      "Output tokens are not billed at all, because cost is determined entirely by the input tokens sent to the model on each request.",
      "Output tokens are typically billed at a higher rate than input tokens, and cost models for the application should reflect both rates separately."
    ],
    "correct": [
      3
    ],
    "explanation": "Output tokens are typically billed at a higher rate because token generation (inference) is significantly more compute-intensive than processing input tokens."
  },
  {
    "id": 71,
    "section": "Testing & Operations",
    "text": "Your Claude application's prompt was written months ago and has not been updated. The team has discovered through evals that the prompt produces good results on common cases but underperforms on a specific category of inputs that has grown in volume.\n\nHow would you respond?",
    "type": "single",
    "options": [
      "Iterate on the prompt to address the underperforming category, validate the change with evals, and continue refining as needed.",
      "Tell users to avoid the underperforming category by adding warnings in the application's user interface about handled inputs.",
      "Replace the prompt with a new one aligned to the underperforming category, treating any common-case performance change as a known tradeoff.",
      "Add the underperforming category to a separate Claude application with its own prompt so the original prompt does not change."
    ],
    "correct": [
      0
    ],
    "explanation": "Iterating on the prompt specifically for the underperforming category and validating with evaluations ensures the prompt improves without degrading common cases."
  },
  {
    "id": 72,
    "section": "Prompt & Context Engineering",
    "text": "Your Claude application produces good responses for typical inputs but struggles with edge cases. You have several labeled examples of edge-case inputs and the desired response for each. You want to use these examples to improve the model's handling of edge cases.\n\nWhat is the best way to use these examples?",
    "type": "single",
    "options": [
      "Embed the examples in a database for the model to find during inference.",
      "Add the labeled edge-case examples to the prompt as few-shot examples so the model can learn the pattern.",
      "Train a custom model on the edge-case examples and deploy that custom model in place of the team's current Claude integration.",
      "Tell users to avoid submitting the edge-case inputs to the application by adding warnings in the application's user interface."
    ],
    "correct": [
      1
    ],
    "explanation": "Adding labeled edge-case examples as few-shot prompts directly teaches the model how to handle those specific patterns accurately."
  },
  {
    "id": 73,
    "section": "Prompt & Context Engineering",
    "text": "A teammate has asked you to explain the difference between context engineering and prompt engineering. They have heard the terms used interchangeably and are unsure how each applies to a Claude application that processes long-running multi-step tasks.\n\nHow would you describe the distinction?",
    "type": "single",
    "options": [
      "Prompt engineering focuses on the model's response, while context engineering focuses on the user's input across many sessions in a long-running multi-step Claude application",
      "Prompt engineering is the older term for prompt design, while context engineering is the newer term that has replaced it in modern Claude applications across the industry.",
      "Prompt engineering shapes individual prompts for specific outputs, while context engineering manages how content flow across turns and steps and takes steps to keep relevant state visible.",
      "Prompt engineering and context engineering each address content the team gives Claude, but the team can group them under a single workflow because the practices use overlapping techniques."
    ],
    "correct": [
      2
    ],
    "explanation": "Prompt engineering focuses on shaping individual model responses, whereas context engineering manages content flow and relevant state across multi-step or multi-turn workflows."
  },
  {
    "id": 74,
    "section": "Testing & Operations",
    "text": "The product team has described a new Claude feature in business terms: \"agents should help our analysts produce client memos faster.\" You need to convert this into actionable technical requirements for the engineering team. Your first step would be to...",
    "type": "single",
    "options": [
      "Ask the analysts about the current memo production process to see where they think Claude could be introduced as a promptdriven drafting step.",
      "Assess what similar agent-based features have been built internally or in the industry and use those precedents to scope the technical approach",
      "Examine what model capabilities and tier options are available and determine which best supports the memo drafting workflow described by the product team.",
      "Interpret the functional and infrastructure requirements implied by the business goal."
    ],
    "correct": [
      3
    ],
    "explanation": "Translating business goals into concrete functional and infrastructure requirements is the necessary first step before architecture, tool, or model selection."
  },
  {
    "id": 75,
    "section": "Testing & Operations",
    "text": "Your Claude application is deployed to development, staging, and production environments. Each environment uses a different model version, different prompt versions, and different plugin dependencies, but the configuration is currently scattered across environment variables, hardcoded values, and undocumented setup scripts.\n\nHow would you manage the configuration?",
    "type": "single",
    "options": [
      "Use the latest available model version everywhere and stop pinning model versions, on the grounds that pinning adds maintenance overhead the team should aim to reduce.",
      "Move all configuration into hardcoded application code to reduce reliance on external configuration sources that are difficult to track over time.",
      "Consolidate the configuration into a version-controlled system documenting model version pinning, prompt versioning, and plugin dependencies for each environment.",
      "Standardize all environments to use the same configuration values to eliminate the differences between development, staging, and production."
    ],
    "correct": [
      2
    ],
    "explanation": "Consolidating configuration into a version-controlled system ensures that model versions, prompts, and dependencies are explicitly tracked and consistent per environment."
  },
  {
    "id": 76,
    "section": "Testing & Operations",
    "text": "Your team uses several plugins across multiple Claude applications, and a recent plugin update introduced a regression. The team had not been tracking plugin versions, so the team cannot easily identify which version was previously working.\n\nHow would you address this?",
    "type": "single",
    "options": [
      "Stop using all plugins until the team can rebuild equivalent functionality directly into the application code, treating plugin avoidance as a way to remove version-related risk",
      "Add explicit plugin version tracking to the project's configuration so the team can identify, pin, and upgrade plugin versions deliberately.",
      "Treat plugins as untrackable third-party code and rely on plugin authors to communicate breaking changes when they happen, with no internal version tracking.",
      "Upgrade every plugin to the latest version on a regular cadence to keep version drift small, on the grounds that drift contributes to regression risk."
    ],
    "correct": [
      1
    ],
    "explanation": "Explicitly tracking plugin versions in the configuration allows the team to pin stable versions and upgrade deliberately, mitigating untrackable regressions."
  },
  {
    "id": 77,
    "section": "Prompt & Context Engineering",
    "text": "A teammate is debugging a Claude application whose system prompt has grown to several hundred lines and now contains overlapping, contradictory, and obsolete instructions.\n\nHow would you advise the teammate?",
    "type": "single",
    "options": [
      "Add more explicit instructions so the most recent rules dominate the model's interpretation of the prompt during each request.",
      "Audit the prompt for overlap, contradiction, and obsolete content, then refactor so each instruction is clear, current, and non-redundant.",
      "Tighten only the contradictory rules first, treating the overlap and obsolete content as lower-priority work the team can address later.",
      "Split the prompt across multiple system prompts so the model sees a smaller portion at any given time."
    ],
    "correct": [
      1
    ],
    "explanation": "Refactoring the system prompt to remove overlapping, contradictory, and obsolete instructions ensures the model receives clear, current, and non-redundant guidance."
  },
  {
    "id": 78,
    "section": "Agent & Workflow Architecture",
    "text": "You are designing a Claude application that will process customer support tickets in two stages: a triage stage that classifies tickets and a response stage that drafts replies. The team is debating whether to use a single Claude call that handles both stages or separate Claude calls for each stage.\n\nHow would you structure the application?",
    "type": "single",
    "options": [
      "Use a single Claude call for triage and then use a non-Claude rule-based system for response generation, on the grounds that rule-based systems are more reliable for drafting replies.",
      "Use multiple Claude calls in parallel that each draft a complete ticket reply, then have a fourth Claude call select the best one to send to the customer.",
      "Use separate Claude calls for triage and response, because each stage has distinct inputs, outputs, and success criteria that benefit from focused prompts.",
      "Use a single Claude call for both stages, on the grounds that a single call is cheaper than multiple calls in any production Claude application setup."
    ],
    "correct": [
      2
    ],
    "explanation": "Using separate Claude calls allows each stage to have a focused prompt tailored to its distinct inputs, outputs, and success criteria."
  },
  {
    "id": 79,
    "section": "Tools, MCP & Claude Code",
    "text": "You are configuring Claude Code for a new project. The team needs to set permissions, default model selections, and environment-specific behavior at the project level so the configuration is consistent across all developers working on the repository. The Claude Code mechanism you would use is...",
    "type": "single",
    "options": [
      "A shared spreadsheet that lists configuration values for team members to reference and update by hand as the project evolves.",
      "Environment variables that each developer sets on their own machine when working with Claude Code on the project.",
      "A system prompt embedded in every Claude Code conversation by each developer at the start of every session in the project.",
      "The settings.json file, scoped at the project level so the configuration applies consistently across developers and persists with the repository."
    ],
    "correct": [
      3
    ],
    "explanation": "A project-scoped settings.json file ensures that Claude Code configurations like permissions and default models apply consistently across all developers on the repository."
  },
  {
    "id": 80,
    "section": "Testing & Operations",
    "text": "A Claude application is occasionally refusing to answer questions that should be in scope, including questions the application has answered correctly in the past. You want to investigate.\n\nWhat is the first step of your investigation?",
    "type": "single",
    "options": [
      "Test whether removing or adjusting those instructions resolves the behavior.",
      "Examine traces of the refused requests to identify what triggers the refusal, whether input patterns, system prompt content, or other context.",
      "Assess whether the refusals cluster around specific input patterns, question types, or time periods by analyzing the distribution of refused requests in the logs.",
      "Identify which questions have been refused and compare them against previously answered questions to determine what changed between the successful and refused interactions."
    ],
    "correct": [
      1
    ],
    "explanation": "Examining traces of the refused requests is the crucial first step to identify the exact input patterns or context triggers causing the unexpected refusals."
  },
  {
    "id": 81,
    "section": "Tools, MCP & Claude Code",
    "text": "You are extending a Claude agent with a capability that needs to be reusable across multiple teams in the organization, with each team able to invoke and use it independently.\n\nHow would you build the capability?",
    "type": "single",
    "options": [
      "As a custom tool embedded in this team's agent only, with other teams able to copy the implementation into their own agents when they need the capability.",
      "As a shared library that each team imports into its own Claude application code, with each team responsible for keeping the library up to date in its integration.",
      "As a Skill or MCP server because both are purpose-built for cross-team reuse independently by each consuming team.",
      "As a wrapper around an existing built-in tool that adds the missing functionality, on the grounds that built-in tools cover the reuse pattern when extended carefully."
    ],
    "correct": [
      2
    ],
    "explanation": "Skills and MCP servers are specifically designed as modular, purpose-built extensions that can be reused independently by multiple teams."
  },
  {
    "id": 82,
    "section": "Tools, MCP & Claude Code",
    "text": "A teammate has asked you to explain why your Claude agent's tools include detailed descriptions in the tool definition, even when the tool name is already descriptive. The teammate suggests removing the descriptions to simplify the tool definitions.\n\nHow would you respond?",
    "type": "single",
    "options": [
      "Suggest replacing the descriptions with example calls embedded in the tool definition, treating example calls as a complete substitute for the prose description.",
      "Agree with the teammate because tool names are sufficient for the model to choose the right tool on every request the agent handles",
      "Explain that the model uses the tool description to decide when to call the tool, and descriptions disambiguate cases where the tool name is not enough.",
      "Suggest moving the descriptions out of the tool definition and into a separate documentation file the team maintains so the tool definitions stay short and the descriptions remain available."
    ],
    "correct": [
      2
    ],
    "explanation": "The model relies on detailed tool descriptions to understand the tool's purpose and disambiguate it from others, ensuring accurate tool selection."
  },
  {
    "id": 83,
    "section": "Agent & Workflow Architecture",
    "text": "You are designing an agent that handles a multi-step research task. You want the agent to break the task into smaller pieces, hand each piece to a focused subagent, and consolidate the results. The agent pattern you would apply is...",
    "type": "single",
    "options": [
      "An orchestrator and subagent pattern with specialized subagents assigned to each subtask.",
      "A memory pattern that stores the entire research history in advance, before any subtask begins execution.",
      "A context-window pruning pattern that drops each subtask's content after the agent moves on.",
      "A single tool-use loop that includes every tool the agent might need across all subtasks."
    ],
    "correct": [
      0
    ],
    "explanation": "The orchestrator and subagent pattern delegates complex tasks to specialized agents and consolidates their focused outputs."
  },
  {
    "id": 84,
    "section": "Security & Guardrails",
    "text": "You are establishing the guardrail strategy for a Claude application. The team wants to ensure guardrail failure does not expose the application to unsafe behavior. The guardrail strategy would...",
    "type": "single",
    "options": [
      "Layer multiple guardrails so a single guardrail failure does not expose the application to unsafe behavior.",
      "Apply guardrails at the application output level only and route flagged responses to a human reviewer before they are delivered to the user.",
      "Implement a single comprehensive system prompt guardrail and validate its coverage against the application's full range of expected inputs.",
      "Apply guardrails at the model level only and rely on the model's built-in safety behaviors to handle any cases the guardrail does not explicitly cover."
    ],
    "correct": [
      0
    ],
    "explanation": "Layering multiple guardrails provides defense-in-depth, ensuring that if one guardrail fails, the application is still protected against unsafe behavior."
  },
  {
    "id": 85,
    "section": "Testing & Operations",
    "text": "You have just shipped a new Claude-powered application to production. The development phase is complete, and the system is now in active use by internal teams. The next phase of work for this system is...",
    "type": "single",
    "options": [
      "Retiring the system, since shipping is the final lifecycle stage for any application that reaches production.",
      "Running a formal post-deployment review that assesses the development phase before the team does any further work on the system.",
      "Operating and maintaining the system, including monitoring, responding to issues, and planning evolution",
      "Handing the system over to a separate operations team that will manage it independently of the development team going forward."
    ],
    "correct": [
      2
    ],
    "explanation": "Once a system reaches production, it enters the operational phase, which involves active monitoring, incident response, and planning for future evolution."
  },
  {
    "id": 86,
    "section": "Testing & Operations",
    "text": "A Claude application that worked well in testing is now occasionally returning outputs that mention information not present in the input. The development team initially assumed the model was hallucinating, so they asked you to troubleshoot.\n\nWhat would you do first?",
    "type": "single",
    "options": [
      "Examine production traces to identify whether the issue is hallucination by the model, context loss, prompt injection, or another failure mode before recommending a fix.",
      "Replace the current model with a larger one to reduce the chance of hallucination, on the grounds that larger models tend to hallucinate less in typical applications.",
      "Apply a retrieval-augmented generation pattern to ground the responses in source content before any further investigation of the production traces.",
      "Add a system prompt instruction telling the model not to invent information, on the grounds that prompt-level instructions are the fastest fix for hallucination concerns."
    ],
    "correct": [
      0
    ],
    "explanation": "Examining production traces is the necessary first step to accurately diagnose whether the issue is a hallucination, context loss, or prompt injection before applying fixes."
  },
  {
    "id": 87,
    "section": "Agent & Workflow Architecture",
    "text": "A team has deployed a multi-agent system in which a primary agent decomposes user requests and delegates subtasks to three specialized subagents: one for data retrieval, one for analysis, and one for report generation. In production, the team observes that subagents are making redundant tool calls, occasionally exceeding token budgets, and sometimes producing outputs that contradict each other - all of which the primary agent passes along without catching.\n\nWhat is the most appropriate way to address these failures?",
    "type": "single",
    "options": [
      "Add retry logic to each subagent so that when a tool call fails, the subagent retries automatically before escalating - and configure each subagent to log its tool calls and outputs to a shared trace so the team can audit redundancy and contradictions after the fact.",
      "Give each subagent read access to the other subagents' outputs so they can identify and resolve contradictions without routing back through the primary agent.",
      "Strengthen the primary agent's management layer to enforce persubagent tool budgets, validate outputs against a defined schema before passing them forward, and establish explicit handoff contracts between stages.",
      "Collapse the three subagents into a single large-context model call that handles retrieval, analysis, and generation in one pass."
    ],
    "correct": [
      2
    ],
    "explanation": "Strengthening the primary agent's management layer to validate outputs and enforce budgets resolves issues with redundant subagent tool calls and contradictions."
  },
  {
    "id": 88,
    "section": "Claude APIs & Models",
    "text": "Your team is integrating Claude into an existing REST API service. The service handles concurrent requests, and you are deciding how to structure the Claude API calls within the existing async codebase.\n\nHow would you structure the Claude calls?",
    "type": "single",
    "options": [
      "Run Claude API calls in a separate thread pool isolated from the rest of the service so the main event loop is not affected.",
      "Replace the existing async REST service with a synchronous service to match the call style of synchronous Claude SDK clients.",
      "Use the Claude SDK's async client and structure Claude calls as awaitable operations alongside the rest of the service's async code.",
      "Make synchronous Claude API calls and block the async event loop until each call completes before processing the next request."
    ],
    "correct": [
      2
    ],
    "explanation": "Using the SDK's async client natively integrates Claude API calls as awaitable operations without blocking the service's async event loop."
  },
  {
    "id": 89,
    "section": "Claude APIs & Models",
    "text": "You are deciding between Claude models for a task. The team has identified three relevant tradeoff dimensions: quality, latency, and cost. The right model is the one that...",
    "type": "single",
    "options": [
      "Satisfies the task's latency requirement first, then is evaluated against quality and cost thresholds to confirm the selection is acceptable across all three dimensions.",
      "Meets the task's cost target within a defined latency budget, with quality validated against a representative sample of inputs after the model is selected",
      "Fits the task's quality, latency, and cost requirements together, recognizing that improving one dimension typically affects the others",
      "Meets the task's quality requirements at an acceptable latency, with cost reviewed separately once the quality and latency bar has been established."
    ],
    "correct": [
      2
    ],
    "explanation": "Model selection requires a holistic evaluation that balances quality, latency, and cost requirements, as improving one typically trades off against the others."
  },
  {
    "id": 90,
    "section": "Claude APIs & Models",
    "text": "The product team has asked you to choose a Claude model for a new feature. The team has provided functional requirements but has not specified performance, cost, or quality targets. The team's product manager says, \"Use whatever model gives us the best results.\" How would you respond?",
    "type": "single",
    "options": [
      "Ask the product team to specify quality, latency, and cost targets, then select the model whose tradeoffs best fit those targets.",
      "Run every Claude model on a representative sample and pick whichever scores best on a generic benchmark.",
      "Choose a mid-tier model and ship the feature, because mid-tier models work for most use cases without specified targets.",
      "Choose the largest, highest-capability Claude model, on the grounds that \"best results\" is most likely to mean highest quality."
    ],
    "correct": [
      0
    ],
    "explanation": "Requesting specific targets for quality, latency, and cost is essential, as 'best results' is subjective and model selection requires deliberate tradeoffs."
  },
  {
    "id": 91,
    "section": "Tools, MCP & Claude Code",
    "text": "A teammate has asked how to extend Claude Code with a custom Skill that the team can invoke during sessions. The Skill consists of a set of instructions and a few support scripts the team wants Claude to be able to call when the Skill is loaded.\n\nWhere is the right place to define the Skill?",
    "type": "single",
    "options": [
      "Define the Skill as a long inline instruction at the top of every CLAUDE.md file in the team's repositories so Claude has access to it on every session.",
      "Define the Skill inside the application's source code as a regular library module and call it from the application code instead of from Claude Code.",
      "Define the Skill in a Skills directory recognized by Claude Code, where Claude can discover and load it during sessions for the team's repositories.",
      "Define the Skill in a personal scratch directory on each developer's machine and load it manually before each Claude Code session that needs it."
    ],
    "correct": [
      2
    ],
    "explanation": "Defining the Skill in a recognized Skills directory allows Claude Code to automatically discover and load it during sessions."
  },
  {
    "id": 92,
    "section": "Testing & Operations",
    "text": "Your team is debating how to manage the prompts used in your Claude application. Some prompts are checked into the code repository, some live in a separate configuration file, and some are constructed inline at runtime. The result is inconsistent, and a recent prompt change went out without code review.\n\nWhat steps would you take?",
    "type": "single",
    "options": [
      "Move all prompts out of version control to a separate spreadsheet that team members can edit freely as the application evolves over time.",
      "Move all prompts to inline runtime construction so the team can update them quickly through a streamlined process outside the standard code review workflow.",
      "Establish a single source of truth for prompts but keep change review optional, allowing developers to update prompts directly when changes are urgent.",
      "Establish a single source of truth for prompts, version-control them alongside code, and require code review for prompt changes."
    ],
    "correct": [
      3
    ],
    "explanation": "Establishing a single source of truth in version control with required code reviews ensures prompt changes are trackable, consistent, and safe."
  },
  {
    "id": 93,
    "section": "Tools, MCP & Claude Code",
    "text": "You are choosing between using STDIO-based communication and HTTP-based communication for an MCP server. The server will be invoked by a Claude Code session running locally.\n\nWhich communication pattern would you use?",
    "type": "single",
    "options": [
      "STDIO and HTTP simultaneously for redundancy, with the team running two communication patterns at the same time across Claude Code sessions.",
      "HTTP on the grounds that HTTP is preferable to STDIO in any context the application might encounter during normal operation.",
      "HTTP polling against the MCP server, treating HTTP as a substitute for the standard MCP communication patterns.",
      "STDIO because STDIO is well-suited to local process communication and avoids unnecessary network setup."
    ],
    "correct": [
      3
    ],
    "explanation": "STDIO is the most efficient and secure communication pattern for local processes like an MCP server invoked by a local Claude Code session."
  },
  {
    "id": 94,
    "section": "Tools, MCP & Claude Code",
    "text": "Your team's Claude agent has accumulated several customizations that bypass the SDK's defaults, including custom history management, retry logic, and error handling. A new team member has proposed reverting all the customizations to maintain the codebase more easily. The tech lead disagrees and says each customization was added for a reason.\n\nHow would you advise the team?",
    "type": "single",
    "options": [
      "Migrate the agent off the SDK and rebuild it with a custom loop.",
      "Revert all customizations to the SDK's defaults to standardize the codebase.",
      "Keep all customizations, trusting that the tech lead's original reasoning is still valid.",
      "Decide on each customization individually based on its original reason and the SDK's current capabilities."
    ],
    "correct": [
      3
    ],
    "explanation": "Reviewing each customization individually ensures the team preserves necessary custom logic while reverting to SDK defaults where native support has improved."
  },
  {
    "id": 95,
    "section": "Security & Guardrails",
    "text": "Your Claude application's content policy specifies categories of content it should not produce under any circumstance. The application currently has no mechanism to enforce this policy, and content matching these categories is appearing in the application's output.\n\nHow would you enforce the content policy?",
    "type": "single",
    "options": [
      "Enhance the system prompt to contain explicit instructions for the categories to avoid, complete with examples of each category. Treat the strengthened prompt as the primary enforcement mechanism for the application's content policy across all responses.",
      "Remove the content policy entirely and let any output reach users during normal operation, accepting whatever content the application produces in response to incoming traffic.",
      "Move enforcement to users by asking them to report content policy violations after the violating content has already reached them in the application's responses.",
      "Add deterministic output filtering that checks responses against the content policy before they reach users."
    ],
    "correct": [
      3
    ],
    "explanation": "Deterministic output filtering provides a guaranteed, hard control to check responses against content policies before they are exposed to users."
  }
];
