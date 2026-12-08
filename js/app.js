(() => {
  const digitsOnly = value => value.replace(/\D/g, "").slice(0, 16);
  const groupDigits = digits => digits.match(/.{1,4}/g)?.join(" ") || "";

  function luhnValid(number) {
    if (number.length !== 16) return false;
    let sum = 0;
    let doubleDigit = false;
    for (let i = number.length - 1; i >= 0; i--) {
      let digit = Number(number[i]);
      if (doubleDigit) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      doubleDigit = !doubleDigit;
    }
    return sum % 10 === 0;
  }

  const basicInput = document.getElementById("basicCard");
  const basicStatus = document.getElementById("basicStatus");
  basicInput.addEventListener("input", () => {
    const digits = digitsOnly(basicInput.value);
    basicInput.value = digits;
    basicStatus.textContent = digits.length
      ? `${digits.length} of 16 digits entered`
      : "";
  });

  const premiumInput = document.getElementById("premiumCard");
  const premiumShell = document.getElementById("premiumShell");
  const premiumStatus = document.getElementById("premiumStatus");

  premiumInput.addEventListener("input", () => {
    const oldValue = premiumInput.value;
    const cursor = premiumInput.selectionStart ?? oldValue.length;
    const digitsBeforeCursor = oldValue.slice(0, cursor).replace(/\D/g, "").length;
    const digits = digitsOnly(oldValue);
    const formatted = groupDigits(digits);
    premiumInput.value = formatted;

    let newCursor = 0, seen = 0;
    while (newCursor < formatted.length && seen < digitsBeforeCursor) {
      if (/\d/.test(formatted[newCursor])) seen++;
      newCursor++;
    }
    premiumInput.setSelectionRange(newCursor, newCursor);

    const valid = luhnValid(digits);
    premiumShell.classList.toggle("is-valid", valid);
    premiumStatus.textContent = digits.length === 0
      ? ""
      : digits.length < 16
        ? `${digits.length}/16 digits`
        : valid ? "Card number looks valid" : "Please check the card number";
    premiumStatus.style.color = digits.length === 16 && !valid ? "#c45b65" : "#728096";
  });

  premiumInput.addEventListener("keydown", event => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") event.preventDefault();
  });
})();