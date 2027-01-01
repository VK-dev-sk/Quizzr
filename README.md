# Quizzr

### Turn your documents into interactive quizzes and writing tests.

Quizzr is an AI-powered study tool that transforms your documents into interactive quizzes and written tests. Upload your study materials, customize your test, and let AI help you prepare for exams more efficiently.

**[Visit Quizzr](https://bubu.run.place/)** · **[View Source Code](https://github.com/VK-dev-sk/Quizzr)**

---

Features

- **AI Quiz Generation** – Automatically generate quizzes based on your uploaded documents.
- **Writing Tests** – Create written-answer tests with AI-generated feedback.
- **Multiple Question Types** – Multiple choice, true/false, matching, fill-in-the-blank, short answers, ordering and more.
- **Customizable Difficulty** – Choose between Easy, Medium and Hard.
- **Flexible Test Length** – Choose how many questions or writing prompts you want.
- **Multiple File Formats** – Upload PDF, Word, PowerPoint or text documents.
- **Multilingual Support** – Generate tests in your selected language.
- **Saved Tests** – Keep your generated tests and access them later.
- **Shareable Tests** – Share your quizzes and writing tests through links.
- **Export Options** – Export tests as standalone HTML files or print them.
- **Dark & Light Themes** – Choose the appearance you prefer.

Getting Started

Using Quizzr is simple:

1. Open [Quizzr](https://bubu.run.place/).
2. Upload your study material.
3. Choose between a multiple-choice quiz or a writing test.
4. Customize the question types, difficulty and number of questions.
5. Select your preferred language.
6. Generate your test and start studying!

Supported File Formats

Quizzr supports the following document formats:

| Format | File extension |
|---|---|
| PDF | `.pdf` |
| Microsoft Word | `.docx` |
| PowerPoint | `.pptx`, `.pptm`, `.ppt` |
| Text files | `.txt` |

Why Quizzr?

Studying from long documents can be time-consuming. Quizzr makes the process easier by turning your existing study materials into interactive learning experiences.

Instead of manually creating questions, you can generate practice tests directly from your notes and focus on understanding and remembering the material.

Technology

Quizzr is built using:

- HTML5
- CSS3
- JavaScript
- PDF.js
- JSZip
- AI-powered question generation

Links

- **Website:** https://bubu.run.place/
- **GitHub:** https://github.com/VK-dev-sk/Quizzr

---

Short-answer numeric grading

Numeric short answers are compared using a conservative unit registry. Equivalent supported units can be converted before the existing 1% numeric tolerance is applied. Answers with incompatible dimensions, unknown units, or a unit on only one side do not receive automatic numeric credit; non-numeric text continues through the existing text grader.

Supported unit families include length (m, cm, mm, km), mass (kg, g, mg), time (s, min, h), volume (L, mL), area (m², cm²), temperature (K, °C, °F), speed (m/s, km/h), force (N), energy (J), power (W), pressure (Pa, kPa), frequency (Hz), and percentages/ratios. Common English unit names and aliases are included. Unsupported or ambiguous units require manual or AI evaluation.

Run the regression tests with Node.js (no third-party test framework required):

```sh
node --test tests/grading.test.js
```

Project Status

Quizzr is an actively developed project. New features, improvements and fixes may be introduced over time.

Suggestions, bug reports and feedback are welcome!

---

*Built with ❤️ by [VK-dev-sk](https://github.com/VK-dev-sk) for students like me.*
