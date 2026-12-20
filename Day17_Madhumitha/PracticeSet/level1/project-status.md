## 1. Project Status Table

| No. | Feature                  | Priority      | Status      |
|-----|--------------------------|---------------|-------------|
| 1   | Search weather by city   | MVP           | Done        |
| 2   | Display temperature      | MVP           | Done        |
| 3   | Display weather condition| MVP           | Done        |
| 4   | Display humidity         | MVP           | Done        |
| 5   | Display wind speed       | MVP           | Done        |
| 6   | Display weather icon     | MVP           | Done        |
| 7   | Responsive design        | MVP           | Done        |
| 8   | Weather search history   | Nice to have  | Not Started |
| 9   | Dark mode                | Nice to have  | Not Started |

## 2. Definition of Done

Weather Search: The feature is done when the user can enter a city name and view its weather details.

Temperature Display: The feature is done when the correct temperature is displayed on the screen.

Responsive Design: The feature is done when the website works properly on mobile, tablet and desktop screens.

## 3. Create a .gitignore File

node_modules/
.env
.DS_Store
dist/
build/

## Explanation:

node_modules/ – Ignores installed Node.js packages.

.env – Prevents API keys and secret information from being uploaded.

.DS_Store – Ignores unnecessary macOS system files.

dist/ – Ignores generated distribution files.

build/ – Ignores generated build files.

## 4. Rewrite Bad Commit Messages

Bad commit message  |	## Good commit message
-----------------------------------------------------
update	            |   feat  : add weather search
changes	            |   fix   : correct login validation
final2	            |   style : improve responsive layout
asdf	            |   docs  : update project README

## 5. Three Habits to Keep Folders and File Names Clean

Use meaningful names for files and folders.

Keep HTML, CSS and JavaScript files in separate folders.

Remove unused files and duplicate code regularly.

## 6. Move Repeated Code into a Function

Before:

document.getElementById("city1").textContent = "Chennai";
document.getElementById("city2").textContent = "Erode";
document.getElementById("city3").textContent = "Coimbatore";

After:

function displayCity(elementId, cityName) {
    document.getElementById(elementId).textContent = cityName;
}

displayCity("city1", "Chennai");
displayCity("city2", "Erode");
displayCity("city3", "Coimbatore");

## 7. Five Steps of the Build Loop

Feature: Weather Search

Plan: Decide how the weather search feature should work.

Code: Write HTML, CSS and JavaScript for the search feature.

Test: Enter different city names and check the results.

Commit: Save the changes using a meaningful Git commit message.

Push: Upload the changes to the GitHub repository.