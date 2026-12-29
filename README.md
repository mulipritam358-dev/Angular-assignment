# Organisation Directory

## Project Overview

The Organisation Directory is a frontend application developed using Angular 18. It allows users to view, search, filter, sort and create organisations.

The application handles inconsistent API data, progressive batch loading, API rate limiting, caching, form validation and accessibility requirements.

## Technology Stack

- Angular 18
- TypeScript
- Angular Signals
- RxJS
- Reactive Forms
- Angular Router
- HTML5 and CSS3
- Jasmine and Karma
- JSON-based Mock API

## Features

- Organisation directory with 137 initial records
- Case-insensitive, debounced search
- Status-based filtering
- Sorting by organisation name and created date
- URL-based search and filter synchronization
- Organisation creation with field-level validation
- Data normalization for inconsistent API records
- Progressive batch loading
- API rate limiting and response caching
- Loading, empty and error states
- Centralized UI strings
- CSS design tokens
- Accessible status indicators and keyboard navigation
- Unit testing

## Installation

Clone the repository:

```bash
git clone https://github.com/mulipritam358-dev/Angular-assignment
```

Navigate to the project directory:

```bash
cd organisation-directory
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

Open the application:

```text
http://localhost:4200
```

## Production Build

```bash
npm run build
```

## Running Unit Tests

```bash
npm test
```

Run tests in headless mode:

```bash
ng test --watch=false --browsers=ChromeHeadless
```

## Mock API

The application uses a local JSON fixture containing 137 initial organisation records.

The mock API simulates:

- A maximum of 25 records per request
- Five requests per 60-second window
- Random response delays between 400 and 900 milliseconds
- Approximately 15% list request failure rate

## Project Structure

```text
src/
  app/
    core/
      i18n/
      models/
      services/
      utils/
    features/
      organisations/
        organisation-directory/
        organisation-table/
        organisation-filters/
        organisation-form/
  styles/
    tokens.css

public/
  data/
    organisations.json

scripts/
  generate-data.cjs
```

## Known Limitations

- The API is simulated using a local JSON file.
- Search and sorting apply only to records currently loaded until loading completes.
- Organisation creation becomes available after all existing records have been loaded.
- Newly created organisations are stored in memory and are not retained after a full browser refresh.
- The application currently supports English UI strings only.
- Rate limiting is simulated within the running application instance.

## Technical Decisions

Refer to DECISIONS.md for architectural decisions, requirement conflicts, trade-offs and AI-tool usage.