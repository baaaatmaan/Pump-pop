# Pump-pop
Play

Pump the balloon up until it pops. Click the Pump button or give it focus and hit Space. The balloon will pop on the tenth pump; start over resets the balloon.

How it works
First open index.html and take a look at the HTML. The CSS is in style.css.
Then open game.js and follow a turn through the code.

The variable pumps counts the number of clicks, which gets incremented on each click. Then draw() updates the size of the balloon. Once the limit is reached, draw() replaces the balloon with text.

Try a modification
Modify the limit from 10 to 5. The balloon should now pop on the fifth click. Save the file and refresh the browser.