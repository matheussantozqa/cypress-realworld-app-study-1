# Cypress Automation Project

This repository contains the end-to-end (E2E) automation tests for the **Cypress Real World App (RWA)**, a full-stack application designed to demonstrate best practices in Cypress testing.

The automation suite is built using **Cypress** and managed with **Yarn**.

## Getting Started

Follow these steps to set up the project, run the application, and execute the E2E tests.

### Prerequisites

Ensure you have the following installed on your system:

| **Node.js** | 20.19.6 | JavaScript runtime environment |

| **Yarn** | v1.22.22 | Package manager for dependencies |

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/matheussantozqa/cypress-realworld-app-study-1
    cd C:/Users/User/Desktop/TI/QA/LUME_STACK_QA/PROJETOS/CYPRESS/REAL_WORL_APP/1/REPO/cypress-realworld-app
    ```

2.  **Install dependencies:**
    Use Yarn to install all required packages, including Cypress and the application dependencies.
    ```bash
    yarn install
    ```

## Running the Application

The application must be running locally before you can execute the Cypress tests against it.

To start the application on `localhost`:

```bash
yarn dev
```

This command will starts the application on a specific port (e.g., `http://localhost:3000`). Keep this terminal window open while running the tests.

## Running the Tests

There are two main ways to run the E2E tests:

### 1. Interactive Mode (Cypress Test Runner)

Use this mode for development, debugging, and watching tests run in real-time.

```bash
yarn cypress open
```

This command will open the Cypress Test Runner application, allowing you to select a browser and a specific test file to run.

### 2. Headless Mode (Command Line)

Use this mode for Continuous Integration (CI) environments or for running all tests quickly from the terminal without opening the browser interface.

```bash
yarn cypress run
```

This command will execute all tests defined in your Cypress configuration and output the results directly to the console.

## Project Structure

The key directories for the automation suite are:

| Directory | Purpose |
| :--- | :--- |
| `cypress/` | Contains all Cypress-related files: E2E test files, fixtures, support commands, and configuration. |
| `data/` | Stores test data, such as JSON files or other data sources used by the tests. |
| `cypress.config.js` | The main configuration file for Cypress. |
| `package.json` | Defines project metadata, dependencies, and all available scripts (`start`, `cypress open`, etc.). |

---
