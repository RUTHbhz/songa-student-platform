# Songa — African Student Talent in Motion

## Selected sector
Education.

## Problem statement
Students across African communities build valuable skills and complete projects, research and theses, but often have few ways to make that work visible beyond their campus. They can miss out on jobs, collaborators, mentors and funders. Limited visibility makes it harder to find people and resources to turn promising ideas into practical solutions.

## Proposed solution
Songa is a community showcase where students can introduce their work and discover what other students are building. Visitors can search and filter posts, save projects for later, and contact their creators directly. The examples represent specific places and challenges in Ghana, Rwanda, Kenya, Senegal, Uganda and the Democratic Republic of the Congo; they are fictional and do not claim to represent every African experience. The prototype stores posts and saved projects in the browser because it has no backend.

The name **Songa** is inspired by the Swahili word for moving forward. It reflects the idea of students making progress together, while the platform welcomes learners from across the continent.

## Intended users
- Students who want to showcase their skills, projects, research or theses.
- Students looking for teammates, collaborators and new ideas.
- Employers, mentors and funders interested in discovering student talent and initiatives.

## Main features
- Browse fictional example projects and posts saved in the current browser.
- Browse fictional student profiles with fields, locations, study levels, skills and goals.
- Search the student directory by name, skill, field or location.
- Create, view, update and delete one personal student profile in local storage.
- Search by title, description, name, field, location, skill or type of work.
- Filter posts by project, research, thesis or skill.
- Publish a post with required-field validation and an optional city/country.
- Save or remove posts from saved projects.
- Contact a creator by email using the visitor’s email app.
- Keep posts and saved projects after a refresh with `localStorage`.
- Get feedback after actions and use the responsive interface on smaller screens.

## Technologies used
- HTML5 for the semantic page structure, navigation, project cards and form.
- CSS3 for the visual design, layouts, CSS illustrations, interaction states and responsive styles.
- JavaScript for search, filters, validation, card rendering, saved projects and browser storage.

## How to use the application
1. Open `index.html` in a recent browser.
2. Browse the examples, search for a keyword, or choose a project type.
3. Select a heart to save a project or remove it from your saved list.
4. Choose **Share your work**, complete the form and publish. Your post appears at the top of the list.
5. Add a city and country if you want to show where you study or work.
6. Select **Get in touch** to open your email application.

Posts and saved projects are stored only in the browser where they were created. Clearing that browser’s site data removes them. Demo contact addresses use `example.com` and are fictional.

## Challenges and lessons learned
The main challenge is keeping search, filters, publishing and saved projects in sync while making the page straightforward to use. A shared rendering function refreshes the project cards after each action. HTML validation and `localStorage` make the prototype interactive without a backend, but browser storage is not shared between users. The sample locations also show why local context matters while avoiding the assumption that one student experience speaks for an entire continent.

## Project presentation
Explain how limited visibility can keep student work from reaching potential collaborators, employers and funders. Demonstrate publishing a post, searching for it, filtering by type, saving it, and refreshing the page to show persistence. HTML structures the page and form, CSS makes the design responsive, and JavaScript connects interactions to data stored in `localStorage`.
