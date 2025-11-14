# Learn Arithmetic and Logic - Interactive Learning App

An engaging and interactive quiz application designed for children ages 6-7 to learn arithmetic and logic through fun and educational quizzes.

## 🎯 Features

### 13 Quiz Types

#### 📐 Mathematics Quizzes (5 types)

1. **➕ Penjumlahan (Addition)** - 50 Questions
   - Learn basic addition for ages 6-7
   - Practice adding numbers 1-10
   - Three difficulty levels: Mudah, Sedang, Sulit

2. **🔢 Penjumlahan Tiga (Three-Number Addition)** - 40 Questions
   - Learn to add three numbers together
   - Practice sequential addition
   - Suitable for advancing students

3. **➖ Pengurangan (Subtraction)** - 50 Questions
   - Master basic subtraction skills
   - Numbers 1-10 subtraction practice
   - Visual and interactive learning

4. **🔀 Operasi Campuran (Mixed Operations)** - 40 Questions
   - Combine addition and subtraction
   - Learn order of operations
   - Real-world problem solving

5. **❓ Bilangan Hilang (Missing Number)** - 50 Questions
   - Find the missing number in equations
   - Develop algebraic thinking
   - Pattern recognition exercises

#### 🧠 Logic Quizzes (7 types)

6. **🔄 Pola Bentuk (Pattern Recognition)** - 40 Questions
   - Continue visual patterns with shapes and colors
   - Develop pattern recognition skills
   - Color and shape sequencing

7. **📊 Susunan Urutan (Sorting & Ordering)** - 40 Questions
   - Sort by size, time, or logical order
   - Arrange items chronologically
   - Understand sequences and progressions

8. **🎨 Kelompokkan (Grouping)** - 40 Questions
   - Group items by color or shape
   - Categorization skills
   - Visual classification

9. **🔢 Lanjutkan Pola (Number Patterns)** - 40 Questions
   - Continue number sequences
   - Recognize numerical patterns
   - Arithmetic progressions

10. **⏭️ Urutan Logis (Logical Sequences)** - 40 Questions
    - Complete logical sequences
    - Time-based orderings
    - Cause and effect relationships

11. **🔍 Temukan yang Berbeda (Odd One Out)** - 40 Questions
    - Identify the different item in a group
    - Classification skills
    - Critical thinking exercises

12. **🧩 Analogi (Analogies)** - 102 Questions
    - Understand relationships between concepts
    - Categorization (animal, fruit, etc.)
    - Habitat, color, size, and function analogies

#### 📝 Language Quiz (1 type)

13. **✏️ Lengkapi Suku Kata Belakang** - 150 Questions
    - Complete words with correct syllables
    - Indonesian language practice
    - Vocabulary building

### Key Features

- 🔊 **Text-to-Speech (TTS)** - Hear proper pronunciation for every question
- ⏱️ **Timer Options** - Choose from no timer, 5s, 10s, 15s, or 20s per question
- 📊 **Progress Tracking** - Save and view your learning history
- ⚙️ **Customizable Settings** - Adjust questions per session (5-20 questions)
- 🎯 **Smart Memory** - Remember answered questions across sessions
- ⭐ **Star Rewards** - Get stars based on performance
- 📈 **Statistics** - Track total sessions, questions, and average scores

## 🎨 Design

- Playful, child-friendly interface with bright colors
- Smooth animations and transitions
- Emoji-based visual learning
- Responsive design for all devices
- Gradient color schemes for each quiz type

### Design System (Quiz)

Untuk konsistensi antar kuis, gunakan komponen desain berikut:

- `QuizLayout`, `QuizHeader`, `QuizStats`, `QuizProgress`, `QuizCard`, `QuizOption`
- `PermissionGate` untuk standard izin audio

Detail spesifikasi token (font, warna HSL, gradient, radius, shadow, motion, layout) dan pola implementasi tersedia di `DESIGN_SYSTEM.md`.

## 🚀 Getting Started

1. Grant audio permission for text-to-speech functionality
2. Complete the onboarding tutorial
3. Select your preferred quiz type
4. Start learning!

### Developer Setup

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Build

```bash
npm run build
```

### Adding New Quiz Types

1. Create quiz folder in `src/features/quiz/<quizName>/`
2. Add files: `metadata.ts`, `data.ts`, `generator.ts`, `index.ts`
3. Register in `src/features/quiz/registry.ts`
4. Use design components from `src/components/design/`

See `src/features/quiz/_TEMPLATE_EXAMPLE/` for reference implementation.

## 🛠️ Technology Stack

- React 18
- TypeScript
- Tailwind CSS
- Vite
- shadcn/ui components
- Web Speech API for TTS

## 📱 Screens

1. Audio Permission
2. Onboarding
3. Home
4. Quiz Selection
5. Quiz Interface
6. Results
7. Settings
8. History

## 🎓 Educational Value

This app helps children ages 6-7:

- **Mathematics Skills**
  - Learn basic arithmetic (addition, subtraction)
  - Understand number patterns and sequences
  - Solve mixed operations problems
  - Develop algebraic thinking with missing numbers

- **Logic Skills**
  - Recognize patterns and sequences
  - Understand relationships and analogies
  - Develop categorization and classification skills
  - Improve critical thinking and problem-solving

- **Overall Development**
  - Build confidence through interactive learning
  - Track learning progress over time
  - Develop concentration and focus
  - Improve memory and recall

## 📊 Quiz Statistics

- **Total Questions**: 682+ questions across all quiz types
- **Mathematics**: 230+ questions
- **Logic**: 302+ questions
- **Language**: 150 questions
- **Difficulty Levels**: Mudah (Easy), Sedang (Medium), Sulit (Hard)

## 📄 License

Created with ❤️ for Indonesian children's education.
