# TinkHer_Hack
Silent_Choir : The handicap of deafness is not in the ear , its in the mind
Silent Choir is a web-based accessibility suite designed to bridge the communication gap for the deaf and hard-of-hearing community. By combining real-time frequency analysis with a high-contrast, "Duelyst-inspired" aesthetic, it transforms auditory alerts into intuitive visual experiences.

🎆Tech stack: HTML5, CSS3, JavaScript (Web Audio API, Web Speech API).🎆

🎆>>>>> Features <<<<<<<<🎆
Intelligent Sound Observation: Detects and identifies specific acoustic signatures including Door Knocks, Vehicle Horns, and Fire Alarms.

Real-Time Translation: Converts spoken audio into text instantly using the Web Speech API, featuring interim results for "live" typing.

High-Tech UI: Features a centered radar-style sensor with a neon conic-gradient scanning animation and volume-reactive pulse effects.

>>>>>>>> Technical Implementation <<<<<<<<<<<<
The project leverages the Web Audio API to perform Fast Fourier Transform (FFT) analysis on incoming microphone data.

 >>>>>>Smart Hysteresis (Flicker Prevention)<<<<<
To ensure a professional user experience, the code includes debounce logic. This prevents the interface from flickering between "Talking" and "Silence" by requiring a consistent period of quiet before switching the display.



FFT Size: 256

Classification Strategy: "Spectral Slicing" — the app analyzes specific frequency bins to differentiate sounds:

Door Knock: Low-frequency impulses in the lower bins.

Vehicle Horn: Mid-range tonal dissonance.

🎆Screenshots🎆

<img width="1920" height="889" alt="Screenshot (765)" src="https://github.com/user-attachments/assets/d4680dd3-5f2b-4358-94ee-99b0b1a81b16" />

<img width="1920" height="913" alt="Screenshot (766)" src="https://github.com/user-attachments/assets/ce6360eb-91c8-4416-8bbe-54b4a44fc6d1" />

<img width="1908" height="902" alt="Screenshot 2026-02-21 185806" src="https://github.com/user-attachments/assets/8b755875-ae8f-40de-82fb-da486bc9d443" />

🎆video🎆

https://github.com/user-attachments/assets/8d728e3a-2a25-4da0-afdb-37939d3c89a7

🎆deployment link🎆
https://navami-s.github.io/TinkHer_Hack/

🎆>>>>>> License <<<<<<<<<🎆
This project is open-source and available under the MIT License.

