# Figma
Ex08 Event Registration Web Application
Date:
AIM:
To design, develop and deploy a web application for event registration using Figma UI tool.

UI DESIGN TOOL:
Figma

DESIGN STEPS:
Step 1:
Use frames to represent screens or sections.

Step 2:
Add column grids for consistent spacing and alignment.

Step 3:
Insert shapes, text, buttons, and icons.

Step 4:
Use Auto Layout for flexible, responsive design.

Step 5:
Define color, text, and effect styles globally for consistency.

Step 6:
Name layers logically and group related elements.

Step 6:
Link frames to show navigation or interactions.

Step 7:
Select the specific frame while generating code using Anima plugin.

CODE:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>TechFest 2027</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <nav><a href="index.html">TechFest 2027</a></nav>
  <main id="home">
    <h1>TechFest 2027</h1>
    <p>A day of coding, design and project contests.</p>
    <p><strong>Date:</strong> 15 February 2027<br><strong>Venue:</strong> College Auditorium</p>
    <button class="btn" id="start">Register now</button>
  </main>
  <main id="register" hidden>
    <h1>Register</h1>
    <form>
      <label>Name <input id="name" type="text" required></label>
      <label>Email <input type="email" required></label>
      <label>Phone <input type="tel" pattern="[0-9]{10}" title="Enter 10 digits" required></label>
      <label>College <input type="text" required></label>
      <label>Department <input type="text" required></label>
      <label>Event
        <select required>
          <option value="">Choose an event</option>
          <option>Coding contest</option>
          <option>UI design</option>
          <option>Project expo</option>
        </select>
      </label>
      <button class="btn" type="submit">Register</button>
    </form>
  </main>
  <main id="success" hidden>
    <h1>&#10004; Registration successful</h1>
    <p id="message"></p>
    <a class="btn" href="index.html">Back to home</a>
  </main>
  <script src="script.js"></script>
</body>
</html>

OUTPUT:

![alt text](<Screenshot (18).png>)

![alt text](<Screenshot (19).png>)

![alt text](<Screenshot (20).png>)

RESULT:
The program to design, develop and deploy a web application for event registration using Figma UI tool is completed successfully.
