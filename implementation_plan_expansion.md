# Implementation Plan - French App Expansion (TC/EN)

## Goal
Refactor the app to use Traditional Chinese (繁體中文) as the primary instructional language, while retaining English. Reorganize content into "Units" and add more vocabulary (Colors, Phrases).

## Proposed Changes

### [MODIFY] [index.html](file:///c%3A/Users/user/demo/index.html)
- **Header**: Change "Voyage en Français" to "法語啟程 (Voyage en Français)".
- **Navigation**: Update links to "單元一 (Unit 1)", "單元二 (Unit 2)", etc.
- **Hero**: Update text to "開啟你的法語之旅 (Begin Your French Journey)".
- **Structure**: Replace simple "Lessons" section with "Units" container.
    - **Unit 1: 基礎 (Basics)**: Greetings, Numbers.
    - **Unit 2: 生活 (Daily Life)**: Review basic phrases, introduce Colors/Food.

### [MODIFY] [script.js](file:///c%3A/Users/user/demo/script.js)
- **Data Structure Update**: Add `chinese` field to all vocabulary items.
    ```javascript
    { french: "Bonjour", english: "Hello", chinese: "你好", icon: "..." }
    ```
- **New Content**:
    - Colors (Rouge, Bleu, etc.)
    - Common Phrases (Comment ça va?, Je m'appelle...)
- **Card Rendering**: Update `createCard` to display both Chinese and English descriptions.

### [MODIFY] [styles.css](file:///c%3A/Users/user/demo/styles.css)
- Adjust card height/layout to fit three lines of text (French, Chinese, English).
- Add styles for "Unit Headers" (distinct sections).

## Verification Plan
- Manual check of UI text rendering (Traditional Chinese).
- Check flashcards for correct tri-lingual display.
- Verify audio playback still works.
