## Alternative Path: publishing invalid dates

### Steps

1. Register a new user.
2. Create a new listing
3. Attempt to publish listing with dates in the past
4. Verify that an error message is shown / the user cannot successfully do this

### Rationale

- we test that validation logic prevents invalid listing dates from being published, which would prevent bookings made on dates outside the available window
- this is a mistake that users are likely to make at some point, so the app should be robust enough to deal with this behaviour

UI testing has been done with Cypress (e2e tests found inside the cypress folder)
