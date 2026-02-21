# TinkHer_Hack
Silent_Choir : The handicap of deafness is not in the ear , its in the mind
Silent Choir is a web-based accessibility suite designed to bridge the communication gap for the deaf and hard-of-hearing community. By combining real-time frequency analysis with a high-contrast, "Duelyst-inspired" aesthetic, it transforms auditory alerts into intuitive visual experiences.

🎆>>>>> Features <<<<<<<<🎆
Intelligent Sound Observation: Detects and identifies specific acoustic signatures including Dog Barks, Door Knocks, Vehicle Horns, and Fire Alarms.

Real-Time Translation: Converts spoken audio into text instantly using the Web Speech API, featuring interim results for "live" typing.

High-Tech UI: Features a centered radar-style sensor with a neon conic-gradient scanning animation and volume-reactive pulse effects.

🎆>>>>>>>> Technical Implementation <<<<<<<<<<<<🎆
The project leverages the Web Audio API to perform Fast Fourier Transform (FFT) analysis on incoming microphone data.

FFT Size: 256

Classification Strategy: "Spectral Slicing" — the app analyzes specific frequency bins to differentiate sounds:

Door Knock: Low-frequency impulses in the lower bins.

Vehicle Horn: Mid-range tonal dissonance.

🎆>>>>>> License <<<<<<<<<🎆
This project is open-source and available under the MIT License.

