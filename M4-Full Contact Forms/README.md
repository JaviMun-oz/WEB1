\# M4 – Full Contact Forms



\## Access the application

Node.js and pnpm are required to run the application. From the project directory, run:



pnpm install

pnpm dev



\### MockAPI Configuration



The application uses MockAPI to store and retrieve contacts. Create a .env file using .env.example as a reference and configure VITE\_API\_URL with the MockAPI project URL.



The API requires a contacts resource containing fullName, email, phone and organization fields.



Restart the development server after modifying the .env file.



\## Core Features

This application is a digital address book that allows users to register, store and view contacts using a remote API.



\### Contact Registration

Users can add contacts by providing their full name, email address, phone number and optionally their organization.



\### Form Validation

React Hook Form and Zod manage form submission and validation. Each contact must have at least an email address or a phone number.



\### International Phone Numbers

A dropdown menu allows users to select their country and calling code, with Spain (+34) selected by default. Phone numbers are validated according to the selected country.



\### Contact Listing

Contacts are stored and retrieved using MockAPI. TanStack Query automatically refreshes the list after a successful submission.



\### User Feedback and Error Handling

The application displays validation errors, loading indicators and submission confirmation messages. Users can retry failed requests, and duplicate submissions are prevented while a request is pending.



\## Project Structure

The application separates its functionalities into components, hooks, schemas and services.



src/main.jsx: Initializes the React application and configures the TanStack Query provider.



src/App.jsx: Coordinates the main application layout and its components.



src/components/:

\- RegistrationForm.jsx manages the contact registration form and its submission.

\- RegistrationList.jsx displays the contacts retrieved from MockAPI.

src/hooks/useContacts.js: Manages remote data retrieval, mutations and query invalidation using TanStack Query.



src/schemas/:

\- registrationSchema.js defines the Zod validation rules for the registration form.

\- contactResponseSchema.js validates the data returned by the API.

src/services/contactService.js: Handles communication with MockAPI, HTTP requests and API response validation.



src/data/phoneCountries.js: Contains the country calling codes and information used for international phone number validation.



src/App.css and src/index.css: Handle the application's appearance, layout and responsive design.



package.json: Contains the project dependencies and Vite commands.



.env.example: Provides the environment variable configuration required to connect to MockAPI.



\## Autopsy



\### React Hook Form and Zod Validation

The application uses React Hook Form to manage form inputs through register() and submissions through handleSubmit(). Zod defines the validation rules in a separate schema, which is connected to the form through zodResolver().



The schema uses superRefine() to ensure that at least an email address or a phone number is provided. It also uses libphonenumber-js to validate phone numbers according to the selected country. The transform() method combines the country calling code and national phone number before submission.



An alternative would have been to manage each input using useState and implement validation manually. However, this would require more code and make validation harder to maintain.



\### TanStack Query and Remote Data Management

The application uses useQuery() to retrieve contacts from MockAPI and useMutation() to submit new contacts. After a successful submission, invalidateQueries() invalidates the contacts query, causing the list to refresh automatically.



TanStack Query also manages loading, error and success states, allowing the interface to provide feedback without manually managing each state.



An alternative would have been to use useEffect, fetch and useState to manage remote data. However, TanStack Query simplifies caching, refetching and request state management while keeping the API logic separate from the interface.



\## API Response Validation (Bonus)

The application uses Zod's safeParse() to validate the data returned by MockAPI when retrieving or creating contacts. The response schemas define the expected fields, data types and length restrictions.



If the API returns invalid data, the service layer throws an error instead of passing corrupted information to the interface.



The tests/contactData.test.js file includes tests that simulate corrupted API responses, such as a numerical fullName or a null id, and verify that the application rejects them correctly.



These tests can be executed using:

pnpm test



\## Use of AI



\### Tools

The tools used were Codex within VS Code, and ChatGPT for planning, troubleshooting, and understanding the implementation.



\### Development Methodology

The assignment was developed in 5 phases. I provided the prompts for each phase, and made a commit once each phase was done. I also did all the testing between phases to ensure everything worked. 



\### Example Prompts
"Implement Phase 3 of M4 – Full Contact Forms, extending the existing React Hook Form implementation. Create a separate Zod validation schema and integrate it through zodResolver."



"Implement Phase 4 of M4 – Full Contact Forms, connecting the validated registration form to remote data using TanStack Query v5. Implement useQuery to retrieve registrations and useMutation to submit validated form data."



"Add a country calling code dropdown beside the phone number input, displaying country names and prefixes. Default to Spain (+34) and provide a comprehensive selection of countries."



"Create a Zod schema for API responses and validate them using safeParse in the service layer. Handle corrupt API data gracefully and provide a reproducible test demonstrating its detection for the bonus objective."



(All prompts included additional requirements, which have been omitted here for clarity.)



\### Personal contribution and verification

All of the application's code was AI-generated. I determined the direction of the project and its features, while Codex implemented the design choices and requirements I specified. I manually tested the application to ensure that its functionality worked as intended.



ChatGPT was also used to plan the development phases, review the assignment requirements, prepare prompts, troubleshoot issues and assist in understanding the generated code while preparing this README.

