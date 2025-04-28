<!-- Logos -->
<p align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" alt="ChatGPT Logo" width="80" style="margin-right: 40px;"/>
  <img src="https://playwright.dev/img/playwright-logo.svg" alt="Playwright Logo" width="80"/>
</p>

# Postman to Playwright API Test Converter

This tool automatically converts Postman API collections into Playwright API tests using Cucumber/Gherkin for behavior-driven testing. It can also use OpenAI (ChatGPT) to generate custom step definitions for your API scenarios.

---

## 🚀 How to Run This Repo

### 1. **Clone and Install**

```bash
git clone <your-repo-url>
cd postman-to-playwright
npm install
```

### 2. **Set Up Environment Variables**

Copy the example env file and edit it:

```bash
cp .env.example .env
```

Edit `.env` and set:

- `API_BASE_URL` (your API's base URL)
- `API_KEY` (your API's auth key, if needed)
- `OPENAI_API_KEY` (your OpenAI key for AI-powered step generation)

Example:

```
API_BASE_URL=https://api.example.com
API_KEY=your_api_key
OPENAI_API_KEY=sk-...
```

### 3. **Convert a Postman Collection**

Export your Postman collection as JSON, then run:

```bash
npm run convert samples/sample-postman-collection.json
```

This will generate:

- `.feature` files in `tests/features/`
- `.steps.ts` files in `tests/step-definitions/` (AI-generated for custom steps)

### 4. **Run the API Tests**

```bash
npm run test:api
```

This runs all generated tests using Playwright and Cucumber.

### 5. **Debugging (Optional)**

Use VSCode's Run & Debug panel. Launch configs are in `.vscode/launch.json`.

---

## 🗝️ API Keys

| Key Name         | Purpose                                  | Where to set |
| ---------------- | ---------------------------------------- | ------------ |
| `API_KEY`        | For authenticating API requests in tests | `.env`       |
| `OPENAI_API_KEY` | For generating step definitions via AI   | `.env`       |

- **Never commit your real `.env` file to git!**
- The converter and test runner will automatically use these keys.

---

## 🗂️ Project Structure (with Mermaid Diagram)

```mermaid
graph TD
  A[Root] --> B[src/converter]
  A --> C[tests/features]
  A --> D[tests/step-definitions]
  A --> E[tests/support]
  A --> F[.github/workflows]
  B --> B1[index.ts]
  B --> B2[feature-builder.ts]
  B --> B3[feature-writer.ts]
  B --> B4[openai-util.ts]
  C --> C1[users.feature]
  C --> C2[products.feature]
  D --> D1[users.steps.ts]
  D --> D2[products.steps.ts]
  D --> D3[common-steps.ts]
  E --> E1[world.ts]
  E --> E2[hooks.ts]
  F --> F1[api-tests.yml]
```

---

## 📚 Support Material & Resources

- [Playwright Docs](https://playwright.dev/docs/api/class-apirequestcontext)
- [Cucumber.js Docs](https://github.com/cucumber/cucumber-js)
- [Gherkin Syntax](https://cucumber.io/docs/gherkin/)
- [OpenAI API Docs](https://platform.openai.com/docs/api-reference)
- [node-fetch](https://www.npmjs.com/package/node-fetch)
- [dotenv](https://www.npmjs.com/package/dotenv)
- [TypeScript](https://www.typescriptlang.org/)
- [VSCode Debugging](https://code.visualstudio.com/docs/editor/debugging)

---

## 🏗️ Example Workflow

1. **Convert**: Postman collection → Gherkin feature + step definitions (AI-powered)
2. **Test**: Playwright + Cucumber runs the generated tests
3. **CI/CD**: GitHub Actions runs tests on every push/PR

---

## 📦 Folder Structure (Summary)

```
├── src/converter/        # Postman collection converter logic
│   ├── index.ts          # Main entry point
│   ├── feature-builder.ts
│   ├── feature-writer.ts
│   └── openai-util.ts    # OpenAI integration
├── tests/features/       # Gherkin feature files
├── tests/step-definitions/ # Step definitions (AI-generated and common)
├── tests/support/        # Shared context and hooks
├── .github/workflows/    # CI/CD pipeline
├── .env.example          # Example env vars
├── package.json, tsconfig.json, cucumber.js
```

---

## 🤖 Powered by

<p align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" alt="ChatGPT Logo" width="40" style="margin-right: 40px;"/>
  <img src="https://playwright.dev/img/playwright-logo.svg" alt="Playwright Logo" width="40"/>
</p>

---

## License

MIT
