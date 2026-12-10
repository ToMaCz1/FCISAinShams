/* FCIS Study Hub — reusable "Math basics" explanations (grey label).
   Use in a lesson:  <div class="mb" data-mb="moveAcross"></div>
   Optional: put a lesson-specific example inside the div; it is shown under the general rule.
   Optional "anim": the name of an Anim.* visual (assets/labs.js), shown inside the box when it opens. Per box: data-anim-opts='{"v":"x"}'. */
window.MathBasics = {
  moveAcross: {t: "Moving a term across the = sign",
    h: "A term can jump to the other side of <b>=</b>, but its sign flips: <b>+</b> becomes <b>−</b>, and <b>−</b> becomes <b>+</b>.<br>Example: $0 = 20 - 9.8t$ → move $-9.8t$ to the left → $9.8t = 20$."},
  divideBoth: {t: "Getting the letter alone (dividing both sides)",
    h: "If the letter is <b>multiplied</b> by a number, divide <b>both sides</b> by that number.<br>Example: $9.8t = 20$ → $t = \\dfrac{20}{9.8} = 2.04$."},
  multiplyBoth: {t: "Getting rid of a fraction (multiplying both sides)",
    h: "If something is <b>divided</b> by a number, multiply <b>both sides</b> by that number.<br>Example: $\\dfrac{x}{2} = 6$ → $x = 12$."},
  substitute: {t: "Plugging a number into a formula",
    h: "Replace <b>every</b> letter with the number, and put the number in brackets so the signs and powers stay right.<br>Example: $x = t^3 - 3t^2$ at $t = 5$: $(5)^3 - 3(5)^2 = 125 - 75 = 50$."},
  subtractNeg: {t: "Subtracting a negative number",
    h: "Minus a negative is the same as plus: $a - (-b) = a + b$.<br>Example: $31 - (-1) = 32$."},
  squareNeg: {t: "Signs when multiplying and squaring",
    h: "(−) × (−) = (+) and (−) × (+) = (−). Squaring <b>always</b> gives a positive number.<br>Examples: $(-20)^2 = 400$ and $-2(9.8)(-50) = +980$."},
  squareRoot: {t: "Undoing a square (square root, ±)",
    h: "To undo $v^2 = 400$, take $\\sqrt{\\ }$ of both sides. There are <b>two</b> answers: $v = \\pm 20$.<br>In physics, choose the sign from the <b>direction</b>: moving down (with up as +) means take the negative one."},
  sqrtBothSides: {t: "Square root of both sides",
    h: "If both sides are a number times something squared, take $\\sqrt{\\ }$ of both sides to remove the squares.<br>Example: $4.9\\,t^2 = 3.5\\,(t+1)^2$ → $\\sqrt{4.9}\\,t = \\sqrt{3.5}\\,(t+1)$."},
  cancelSame: {t: "Cancelling the same term on both sides",
    h: "If <b>exactly the same</b> term appears on both sides, subtract it from both sides and it disappears.<br>Example: $20t - 4.9t^2 = 43.6t - 4.9t^2 - 67.6$ → the $-4.9t^2$ cancels."},
  quadratic: {t: "Solving an equation with t² and t (quadratic formula)",
    h: "Rearrange it to $a t^2 + b t + c = 0$, then $$t = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$ You usually get two answers. Keep the one that makes sense, for example a <b>positive</b> time."},
  powerRule: {t: "Differentiating a power of t", anim: "powerRule",
    h: "Bring the power down to multiply, then lower the power by 1: $\\frac{d}{dt}t^n = n\\,t^{n-1}$. A number on its own (a constant) becomes 0.<br>Example: $\\frac{d}{dt}(t^3 - 3t^2 + 6) = 3t^2 - 6t$."},
  unitConvert: {t: "Converting units first",
    h: "Always change everything to the same units (usually meters and seconds) <b>before</b> using a formula.<br>1 m = 100 cm, so 14.0 cm = 0.140 m."},
  absValue: {t: "Absolute value |…|",
    h: "The bars $|\\ |$ mean \"remove the sign\": the result is always positive or zero.<br>Examples: $|10 - 14| = |-4| = 4$ and $|6| = 6$."},
  average: {t: "Average of two values",
    h: "Add them, then divide by 2: the average of $v_i$ and $v_f$ is $\\dfrac{v_i + v_f}{2}$."}
};
