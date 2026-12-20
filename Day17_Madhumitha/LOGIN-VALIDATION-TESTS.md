# Login Form Validation – Test Cases

## Project
WeatherNow – Weather Forecast Application

## Test Results

| No. | Test Case | Expected Result | Status |
|---|---|---|---|
| 1 | Empty email | Please enter your email address. | Passed |
| 2 | Empty password | Please enter your password. | Passed |
| 3 | Invalid email | Please enter a valid email. | Passed |
| 4 | Password below 6 characters | Password must have at least 6 characters. | Passed |
| 5 | Incorrect login details | Invalid email or password. | Passed |
| 6 | Valid login details | Redirect to home page. | Passed |

## Validation Summary

- Added separate error messages for empty email and password.
- Added email format validation.
- Added minimum password length validation.
- Checked login credentials.
- Tested successful login.

**Result:** 

Login form validation tested successfully.