import { calculateTip } from "./logic.js";

const $ = (id) => document.getElementById(id);

function update() {
  const bill = parseFloat($("bill").value) || 0;
  const tip = parseFloat($("tip").value) || 0;
  const people = parseInt($("people").value, 10) || 1;
  try {
    const r = calculateTip(bill, tip, people);
    $("result").textContent =
      `Tip: ${r.tip} | Total: ${r.total} | Each: ${r.perPerson}`;
  } catch {
    $("result").textContent = "Please enter valid numbers.";
  }
}

["bill", "tip", "people"].forEach((id) =>
  $(id).addEventListener("input", update)
);
update();
