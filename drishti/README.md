# Drishti – A Voice-First AI Companion for Blind and Low-Vision People

**Drishti** is an affordable, voice-first AI companion designed to help blind and low-vision individuals access everyday visual information independently. It uses speech recognition, text-to-speech, camera access, and AI-powered image understanding to make visual information accessible through natural conversations.

The application is designed with a mobile-friendly interface, accessibility support, and multilingual interaction, with a focus on Indian users.

---

## Problem Statement

Blind and low-vision individuals often face challenges accessing everyday visual information, such as:

- Reading medicine labels, documents, and printed text.
- Identifying objects and understanding their surroundings.
- Recognizing bus numbers and public transport information.
- Accessing visual information without depending on another person.

Existing assistive technologies can be expensive, fragmented across multiple applications, or difficult to use.

Drishti aims to address these challenges through an affordable, accessible, and conversational AI solution.

## Key Features

### 1. Voice-First Interaction
- Large, full-screen tap-to-talk interface.
- Continuous voice conversations without repeated activation.
- Interruptible speech responses.
- Clear Listening, Thinking, and Speaking status indicators.
- Screen-reader-friendly accessibility labels.
- Support for browser speech recognition and speech synthesis.

### 2. Multilingual Support
Designed to support major Indian languages:

- English
- Hindi
- Telugu
- Tamil
- Kannada
- Malayalam
- Marathi
- Bengali
- Gujarati
- Punjabi
- Other regional languages wherever browser and speech services permit.

Users can change languages using natural voice commands. The application aims to accommodate regional accents and code-mixed conversations.

### 3. AI-Powered Camera Assistance
- Opens the rear camera through voice commands.
- Provides spoken camera instructions.
- Uses a countdown with audio cues before capturing an image.
- Automatically captures images after the countdown.
- Resizes images before AI analysis.
- Provides concise image descriptions.
- Supports unlimited follow-up questions about the captured image within the current session.
- Replaces previous image context when a new image is captured.

### 4. Everyday Assistance

**Reading Assistance**
- Reads medicine labels, documents, signs, and printed text.
- Identifies unclear or blurry text.
- Advises users to consult a pharmacist for medicine-related dosage questions.

**Object Recognition**
- Identifies objects.
- Describes visible appearance and surroundings.

**Public Transport Assistance**
- Helps identify bus numbers.
- Provides route information only when it can be verified through reliable sources.

**Phone Assistance**
- Supports voice-based YouTube opening and search commands.
- Provides a demonstration of voice-based note creation.
- Requires confirmation before saving or sharing information.

### 5. Accessibility
- Mobile-responsive design.
- Chrome browser support.
- TalkBack compatibility.
- High-contrast status indicators.
- Large interactive controls.
- Reduced-motion support.
- Spoken feedback for important actions.

### 6. Privacy and Safety
- Images are maintained in temporary session memory.
- No permanent image storage.
- Confirmation required before saving notes.
- Passwords, PINs, and banking credentials must never be stored.
- Camera and microphone access require user permission.
- Does not make safety-critical decisions, such as declaring roads safe to cross.

---

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Speech Recognition | Web Speech API |
| Text-to-Speech | SpeechSynthesis API |
| Camera Access | MediaDevices API |
| Image Understanding | Vision-capable AI model |
| Browser | Google Chrome |
| Accessibility | ARIA, TalkBack support |

*The exact AI provider and backend technologies depend on the implementation.*

## System Workflow

1. User activates Drishti through the main interaction area.
2. Drishti greets the user and starts listening.
3. Speech recognition converts the user's speech into text.
4. The application identifies the user's request.
5. For ordinary questions, the AI generates a response.
6. For visual assistance, the camera captures an image and sends it for analysis.
7. The AI generates a concise description or answers follow-up questions.
8. Text-to-speech converts the response into spoken output.
9. Drishti returns to listening for the next interaction.

---

## Installation and Setup

### Prerequisites
- Google Chrome browser.
- Internet connection.
- Microphone and camera.
- AI model API key, if required by the implementation.
- Backend environment, if applicable.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/drishti.git
```

### 2. Navigate to the Project

```bash
cd drishti
```

### 3. Install Dependencies

If the project includes a Python backend:

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file and configure the required credentials.

```env
AI_API_KEY=your_api_key
```

Never upload your actual `.env` file or API keys to GitHub.

### 5. Run the Application

Follow the frontend and backend startup instructions provided in the project directory.

For a static frontend, use a local development server rather than opening the HTML file directly.

### 6. Grant Permissions

Open the application in Chrome and allow microphone and camera access when prompted.

---

## Accessibility and Compatibility

Drishti is designed primarily for mobile browsers and Chrome.

Some capabilities depend on browser support:

- Speech recognition language availability varies.
- Speech synthesis voices depend on installed or browser-provided voices.
- Camera access requires HTTPS or localhost.
- TalkBack compatibility should be tested on actual Android devices.
- Background listening is not guaranteed by browser APIs.

When a service or permission is unavailable, the application should communicate the limitation rather than pretending the operation succeeded.

---

## Privacy and Responsible Use

Drishti is an assistive information tool, not a replacement for human assistance in safety-critical situations.

Users should continue relying on their white cane, guide dog, or trusted people when navigating roads and unfamiliar environments.

Image processing and note storage must follow the application's privacy settings and actual implementation. Demo functionality should be clearly identified.

---

## Future Enhancements

- Improved multilingual speech recognition and regional accent handling.
- Better support for Indian code-mixed conversations.
- Real-time scene understanding.
- Reliable public transport information integration.
- Offline assistance for selected features.
- Enhanced OCR for Indian scripts.
- Improved accessibility testing with blind and low-vision users.
- Android application integration.

---

## Project Goal

Our goal is to make everyday visual information more accessible through natural voice interaction.

**Drishti – See the world through conversation.**

---

## License

Add an appropriate open-source license to this repository before distributing the project.
