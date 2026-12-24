const limit = 10;
let pumps = 0;

const balloon = document.querySelector("#balloon");
const pump = document.querySelector("#pump");
const pop = document.querySelector("#pop");
const message = document.querySelector("#status");

function draw() {
      const finished = pumps >= limit;
        balloon.hidden = finished;
          pop.hidden = !finished;
            pump.disabled = finished;
              // A full balloon is three times its starting size.
                balloon.computedStyleMap.transform = "scale(" + (1 + (2 * pumps) / limit) + ")";
                  message.textContent = pumps === 1 ? "1 pump" : pumps + " pumps";
                    if (finished) message.textContent += " — you popped it!";
}

pump.onclick = function () {
      pumps++;
        draw();
};
document.querySelector("#reset").onclick = function () {
      pumps = 0;
        draw();
          pump.focus();
};
draw();

