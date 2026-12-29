# Technical Decisions

## 1. Conflict: Display All Organisations vs API Limitations

**Chosen approach:** Progressive batch loading with response caching and client-side rate limiting.

**Rejected approach:** Fetching all records in a single request or sending all requests simultaneously without respecting API limits.

**Reason:** The operations team requires all organisations on a single page, while the API allows a maximum of 25 records per request and five requests per minute.

Progressive loading displays available records without waiting for the entire dataset.

**Trade-off:** Loading all 137 records can take more than one minute. Search, filtering and sorting operate on currently loaded records until loading completes. This limitation is communicated through the UI.

## 2. Conflict: Status Indicator vs Accessibility

**Chosen approach:** Display a coloured dot together with a readable status label.

**Rejected approach:** Displaying only a coloured dot.

**Reason:** Users with colour vision deficiencies may not distinguish statuses based on colour alone. Text provides an additional and accessible way to communicate status.

**Trade-off:** The status column requires slightly more horizontal space.

## 3. Data Normalization

**Chosen approach:** Normalize raw API records through a dedicated mapper before displaying them.

**Rejected approach:** Modifying the original JSON fixture or handling every invalid value directly inside UI components.

**Reason:** A dedicated mapper separates inconsistent API data from the presentation layer.

The mapper handles missing names, inconsistent status values, invalid member counts, invalid email addresses and invalid dates.

**Trade-off:** Additional mapping logic must be maintained when the API data structure changes.

## 4. Duplicate Organisation IDs

**Chosen approach:** Generate a unique row key using the original ID and record position.

**Rejected approach:** Using the organisation ID alone as the table tracking key or removing duplicate records.

**Reason:** The supplied fixture contains duplicate IDs. Unique row keys allow both records to remain visible and be tracked independently.

**Trade-off:** Position-based keys assume stable ordering in the mock dataset. A production API should provide a genuinely unique identifier.

## 5. State Management

**Chosen approach:** Angular Signals and computed signals for component state and derived values.

**Rejected approach:** Introducing an external global state management library.

**Reason:** The application is small, and Signals provide sufficient reactive state management without additional dependencies.

**Trade-off:** A larger application might require a more structured shared state management approach.

## 6. Organisation Creation

**Chosen approach:** Allow organisation creation only after all existing records are loaded.

**Rejected approach:** Checking name uniqueness against a partially loaded dataset.

**Reason:** The complete dataset is required to verify case-insensitive organisation name uniqueness reliably.

**Trade-off:** Users may need to wait for progressive loading to finish before creating an organisation.

Newly created records are stored in memory because a persistent backend is outside the assignment scope.

## 7. Centralized UI Strings and Design Tokens

**Chosen approach:** A single English JSON dictionary and global CSS custom properties.

**Rejected approach:** Hardcoded component strings, colours and spacing values, or introducing a complete multilingual framework.

**Reason:** This provides centralized maintenance without unnecessary dependencies.

**Trade-off:** Runtime language switching and advanced localization are not implemented.

## 8. Testing

**Chosen approach:** Focus unit tests on important business logic, including data normalization, API behaviour, rate limiting, search and filtering.

**Rejected approach:** Implementing exhaustive component and end-to-end test coverage within the assessment.

**Reason:** The selected tests focus on the most important data-handling and functional risks.

**Trade-off:** Additional integration and end-to-end tests would provide greater confidence in production.

## 9. AI Tool Declaration

ChatGPT was used as a learning and development assistant throughout this assessment.

AI assistance included:

- Understanding Angular concepts through comparisons with React
- Planning the application architecture and folder structure
- Generating and reviewing implementation code
- Developing data normalization and mock API logic
- Implementing Signals, components, routing and reactive forms
- Implementing rate limiting and caching
- Developing accessibility features and unit tests
- Preparing project documentation and deployment guidance

I used AI assistance while implementing and verifying the application locally. My primary professional frontend experience is with React, and this assessment also served as an opportunity to gain practical Angular experience.

## 10. Future Improvements

With additional development time, I would prioritize:

- Persistent backend storage and server-side uniqueness validation
- Server-side searching, filtering and sorting
- Improved handling of API failures and concurrent requests
- Additional integration and end-to-end testing
- More comprehensive accessibility testing