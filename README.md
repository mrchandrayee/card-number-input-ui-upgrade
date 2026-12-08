# Card Number Input UI Upgrade

A responsive, runnable HTML/CSS/JavaScript recreation of the uploaded 12.87-second video.

## Video-matched screen
- Heading: CARD NUMBER INPUT UI UPGRADE — HTML | CSS | JS
- Basic Card Number pill heading and simple card-icon input.
- Premium Card Number pill heading and elevated input with blue card icon.
- Premium floating "Card Number" label and green validation check when the number is valid.
- Blue "Follow For More UI Inspiration" text.
- Two dark source-code preview panels.

## Working behaviour
- Basic field accepts digits and caps input at 16 digits.
- Premium field accepts digits, formats them in groups of four, and caps input at 16 digits.
- Premium label floats on focus or when the field contains a value.
- Premium field runs the Luhn checksum and displays a green check for a checksum-valid 16-digit number.
- Example test number shown in the recording: `4242 4242 4242 4242`.
- Keyboard, mobile numeric keypad and paste are supported.

## Run
Open `index.html` directly, or run:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Source fidelity
The visible screen labels and layout are reproduced. The video shows the card-number formatting code (`replace(/\D/g, "")`, four-digit grouping) and premium field styling concepts; these are implemented in the project. The original source text in the small code panels is not fully legible, so missing code is reconstructed as a complete working implementation. This is a front-end demo and does not process payments or transmit card details.
