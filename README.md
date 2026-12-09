# Charity's Portfolio

## Project Overview

This portfolio was created to showcase my skills, projects, and progress as an Information Technology student. It includes three pages: Home, Projects, and About/Contact.

Throughout this course, I have continued improving my website by adding responsive layouts, interactive features, accessibility improvements, and more information about my technical skills and career goals.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- CSS Grid
- Flexbox
- Media Queries
- Visual Studio Code
- GitHub and GitHub Pages

## Featured Projects

- **Interactive E-Commerce Storefront:** A working demonstration of a shopping cart with inventory restrictions, quantity controls, and automatic price calculations.
- **Personal Portfolio:** A responsive and accessible website that showcases my technical skills and projects.
- **The Daily Grind:** An Excel-based decision support system used to calculate business expenses, profits, and break-even points.
- **Executive Dashboard:** A spreadsheet dashboard that presents information through charts and visual summaries.

## Visual Design

### Color Palette

I chose a blue, white, and gray color palette because I wanted my portfolio to look professional, organized, and easy to read.

| Color | Hex Code | Purpose |
|---|---|---|
| Deep Navy | #243447 | Header, footer, and buttons |
| Ocean Blue | #174A70 | Interactive elements |
| Slate Blue | #3D566E | Hover effects |
| Soft Blue | #E8EEF4 | Skill boxes and tags |
| Light Gray | #F4F6F8 | Page background |
| White | #FFFFFF | Content cards |
| Charcoal | #333333 | Body text |

### Typography

I used two complementary Google Fonts throughout my website:

- **Playfair Display:** Used for headings to give the website a more professional and elegant appearance.
- **Lato:** Used for body text because it is clean and easy to read.

Using the same font pairing throughout all three pages helps maintain a consistent design.

## Gestalt Design Principles

### 1. Proximity

I used proximity by grouping related information together. On my Home page, I grouped my technical skills inside one section. On my Projects page, each project has its own card containing a description and related skills. I also grouped the contact form fields inside a fieldset.

### 2. Similarity

I used similarity by keeping the same navigation, colors, fonts, buttons, and card styles throughout my website. This helps visitors recognize familiar elements when moving between pages.

### 3. Common Region

I used common region by placing related information inside individual boxes and cards. This helps separate my projects, technical skills, career goals, and contact information so visitors can easily understand which information belongs together.

### 4. Figure-Ground

I used white content cards against a light gray background to help separate the main content from the rest of the page. I also used darker blue buttons and headers to create contrast and make important elements stand out.

## Responsive Web Design

I improved my website by using CSS Grid, Flexbox, and multiple media queries.

Originally, most of my content was stacked vertically and would only become narrower when the screen size changed. I redesigned my layouts so that the content actually rearranges depending on the screen size.

- CSS Grid organizes my project cards, technical skills, and About/Contact sections.
- Flexbox helps align navigation links, buttons, skill tags, and shopping cart controls.
- Media queries change the number of columns, spacing, and layout for smaller screens.
- Images resize to fit their containers.

I tested the updated layouts at different screen widths to make sure the content remains readable without horizontal scrolling.

## JavaScript Interactions

### Featured Projects Toggle

I added a button that allows visitors to show or hide my featured projects. The button text and aria-expanded attribute update depending on whether the content is visible.

### Contact Form Validation

My contact form includes four fields: Full Name, Email Address, Subject, and Message.

Each field has a connected label, and the form uses a fieldset and legend to organize the information. JavaScript displays error messages when required fields are empty or an email address is invalid.

The form is currently a demonstration and does not send actual messages.

### Interactive Storefront Demo

I created an interactive storefront demonstration to show how JavaScript can be used in an e-commerce website.

Visitors can:

- Add products to a shopping cart.
- Increase or decrease product quantities.
- View available inventory.
- See the total price update automatically.
- Reset the demonstration.

The inventory controls prevent visitors from adding more products than are available. All products are fictional, and no actual purchases or payments are processed.

## Accessibility Testing and Fixes

During Milestone 3, I tested all three pages using the WAVE accessibility evaluation tool.

- **Home:** 0 errors, 0 contrast errors, and 1 alert.
- **Projects:** 0 errors, 0 contrast errors, and 0 alerts.
- **About/Contact:** 0 errors, 0 contrast errors, and 0 alerts.

All three pages received an AIM Score of 10 out of 10 during that milestone.

The Home page had one redundant link alert involving the About/Contact page. I reviewed the alert, and WAVE reported no accessibility errors.

### Accessibility Improvements

- Added descriptive alternative text to my portfolio image.
- Corrected empty links.
- Connected form labels to their input fields.
- Added visible form validation messages.
- Used a fieldset and legend to organize the contact form.
- Included visible keyboard focus indicators.
- Added accessible labels to shopping cart controls.
- Used a live region to announce shopping cart total updates.
- Included reduced-motion styling for project card animations.

### Final Portfolio Accessibility Testing

After redesigning and publishing my portfolio, I tested all three pages again using the WAVE accessibility evaluation tool.

- Home: AIM Score of 10/10.
- Projects: AIM Score of 10/10.
- About/Contact: AIM Score of 10/10.

All three pages maintained an AIM Score of 10 out of 10 after the responsive design improvements and additional JavaScript features.

## Color Contrast

During Milestone 3, I checked my website's colors using the WebAIM Contrast Checker and WCAG contrast calculations.

- Dark text (#333333) on light gray (#F4F6F8)
- White text (#FFFFFF) on dark blue (#243447)
- Dark text (#333333) on white (#FFFFFF)
- Dark text (#222222) on white (#FFFFFF)
- White text (#FFFFFF) on blue (#174A70)
- White text (#FFFFFF) on darker blue (#103550)
- Red error text (#A11616) on white (#FFFFFF)

These color combinations passed WCAG AA contrast requirements during my previous testing. I maintained the original color palette while redesigning my website.

## Live Website

https://charityhatcher.github.io/portfolio/

## Conclusion

Creating this portfolio helped me understand how HTML, CSS, JavaScript, accessibility, and responsive design work together. I learned that a website should not only look good but also be functional and easy to navigate on different devices.

I am especially proud of how much my website has improved from its original design. Adding responsive layouts and an interactive storefront helped me apply what I learned in class to more practical projects.

I plan to continue updating my portfolio as I learn new skills and complete more projects throughout my Information Technology degree.
