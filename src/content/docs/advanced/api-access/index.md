---
title: API Access
description: Learn how to use Testomat.io API tokens to securely connect and interact with your test management projects. This guide covers access token types, authentication requests, suite and test retrieval, and operations with test runs for efficient integration and automation.
type: article
url: https://docs.testomat.io/advanced/api-access
head:
  - tag: meta
    attrs:
      name: keywords
      content: Testomat.io, API access, API token, test management, test automation, test documentation, test suites, test runs, REST API, automation, CI/CD integration, autotest failures, explain failures, test coverage, debugging, test design, Jira integration, traceability, software testing, generate test cases, analyze logs
---
 
Testomat.io has an API you can use to connect your own tools to your projects, automate work, and pull data out. Requests and responses follow the [JSON API](https://jsonapi.org) standard.

![How the Testomat.io API is organised: access tokens, authentication, and Public API v2](./images/api-overview.png)
 
## Access Tokens

Access to the API goes through **access tokens**. Only a system or a person with a token can reach your projects. There are two types of tokens.
 
| Token | What it opens | Use it for |
| ----- | ------------- | ---------- |
| **General token** | All projects in your account | Admin work and automation across several projects |
| **Project token** | One project | Importing tests and reporting results |
 
![Testomat.io - Access Tokens](./images/1-access-tokens.png)

### Sign In to Testomat.io Apps

Testomat.io apps, such as the browser extension, Testeiya, and the Jira app, connect to your Testomat.io account with an access token. Testomat.io creates this token for you, so you don't have to make one by hand.

1. In the app, choose to authorize with Testomat.io. In the browser extension, click **Open Testomat.io & authorize**.
2. Sign in to Testomat.io, if you aren't signed in yet.
3. On the authorize page, check the app name and your email.
4. Click **Authorize**. Testomat.io creates an access token that is valid for 1 year.
5. Paste the token into the app. In the browser extension, paste it into **Access token** and click **Connect**.

![The Authorize page and the Connect to Testomat.io panel of the browser extension](./images/oauth-authorize.png)

The app is now connected. It can read and change the same projects that you can.

The token shows on **Account → Access tokens** with the label **Authorized for** and the app name. To stop the access of an app, pause or delete its token there. The app stops working with your account right away.

:::note

You can also connect an app with a general token that you create yourself.

:::
 
## Log in to the API
 
Every API call needs a JWT token. You get one by logging in first.
 
1. Send a login request. **Use your API token:**

   ```bash
   POST /api/login
 
   {
     "api_token": "testomat_EXAMPLETOKENt7dp5VFPR_h8b8SO12EXAMPLETOKEN"
   };
   ```
 
   **Or use your email and password:**
   ```bash
   POST /api/login
 
   {
     "email": "test.testomat@gmail.com",
     "password": "Test123!"
   };
   ```
 
2. Take the JWT from the response:
   ```json
   {
     "jwt": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
   }
   ```
 
3. Put that JWT in the Authorization header of every request you send next.

## Listing Suites and Tests
 
Because test suites are nested, one request is not enough. You build the tree step by step.
 
1. List Root Suite:

   ```bash
   GET /api/<project_name>/suites
   ```
 
2. Take each suite ID from the response and ask for that suite:

   ```bash
   GET /api/<project_name>/suites/:suite_id
   ```
 
3. Repeat step 2 for every child suite you get back, until nothing new comes.

Each suite response holds the suite metadata (name, ID, description, and so on), the IDs of its child suites, and the tests inside it.
 
## Working with Runs Results

You can use the API to list, create, and inspect runs within a project.

**Important:** In the testomat.io API, the path parameters `/run/...` and `/testrun/...` refer to **two different resources**:

- **`/run/...`** endpoints return information about a **Run** - the execution session itself - including the list of tests that belong to it.
- **`/testrun/...`** endpoints return **Test Run** records - the *results* of individual tests executed within a run.

### **List Runs**

Retrieve all test runs associated with a project.

```bash
GET /api/{project_id}/runs
```

### **Get Run Details**

Retrieve details of a specific run by ID.

```bash
GET /api/{project_id}/run/{id}
```

To get all test results from a specifc run:

```bash
GET /api/{project_id}/testruns?run_id={run_id}
```

## Public API v2
 
Public API v2 uses the same request and response shape for every endpoint. That makes it easier to write an integration and easier for an AI agent to use. It supports requests to a branch, grouped counts, run statistics, analytics, and pagination. For additional information see [Testomat.io API Reference](https://app.testomat.io/docs/public-api).

Public API v2 also lets you import suites from a CSV, XLS, or XLSX file, share tests and suites in bulk by their IDs or labels, and create and update milestones.

Run responses also include when a run was launched and finished, and the test runs list can return the test version and description for each result.

### Company Endpoints

Company owners and managers can work with the whole company through Public API v2: list its users and projects, and create tokens for automation.

Use a **general token** of a company owner or manager. Project tokens don't work for these endpoints. Send the token in the header:

`Authorization: Bearer <your general token>`

| Method | Endpoint | What it does |
| --- | --- | --- |
| `GET` | `/api/v2/companies/{company_id}/users` | Lists the company users with their role (`owner`, `manager`, `qa`, `billing`, `readonly`) and status (`active`, `paused`, `removed`) |
| `GET` | `/api/v2/companies/{company_id}/projects` | Lists all company projects, including the projects you aren't a member of |
| `POST` | `/api/v2/companies/{company_id}/tokens` | Creates a general token, or a project token when you send `project_id` |
| `POST` | `/api/v2/companies/{company_id}/tokens/refresh` | Gives a token a new key |

`{company_id}` is the company slug.

#### Create a Token

```bash
POST /api/v2/companies/{company_id}/tokens

{
  "name": "CI token",
  "project_id": "my-project"
}
```

| Field | What it means |
| --- | --- |
| `name` | The token name. |
| `project_id` | Optional. The project slug. With it, you get a project token. Without it, you get a general token. To create a project token, you need write access to that project. |
| `expires_at` | Optional. When the token expires. By default, in 3 months. |
| `permanent` | Optional. `true` creates a token that never expires. Only a request made with a permanent token can do this. |

The response returns the new key in `api_key`. Copy it and keep it safe.

#### Refresh a Token

```bash
POST /api/v2/companies/{company_id}/tokens/refresh

{
  "api_key": "testomat_EXAMPLETOKEN"
}
```

You get a new key for the same token. A temporary token also gets 3 more months. A permanent token stays permanent.

For the full request and response format, see [Testomat.io API Reference](https://app.testomat.io/docs/public-api).
 
### Testomat.io MCP Server v2.0
 
The MCP Server speaks the Model Context Protocol, so AI assistants can work with [Public API v2](https://docs.testomat.io/advanced/api-access/#public-api-v2) directly. It can do the following:
 
- Full CRUD support for core entities.
- Read-only tags access.
- Issues management.
- Smart search.
- Issue linking.
- API compatibility layer.
- Run management.
- TQL-based search standardization.
- Safe TQL usage guidance.

## Importing and Reporting
 
Importing and reporting use a **project token**, not a JWT. One token opens one project, which is all these operations need: sending tests into a project, and reporting results back to it.
 
- [Importing API (1.0.0)](https://testomatio.github.io/check-tests)
- [Reporting API (1.0.0)](https://testomatio.github.io/reporter)
