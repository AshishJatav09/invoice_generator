const SMALL_NUMBERS = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
];

const TENS = [
  "",
  "",
  "Twenty",
  "Thirty",
  "Forty",
  "Fifty",
  "Sixty",
  "Seventy",
  "Eighty",
  "Ninety",
];

function formatSegment(number) {
  if (number < 20) {
    return SMALL_NUMBERS[number];
  }

  if (number < 100) {
    return [TENS[Math.floor(number / 10)], SMALL_NUMBERS[number % 10]]
      .filter(Boolean)
      .join(" ");
  }

  const hundredWord = `${SMALL_NUMBERS[Math.floor(number / 100)]} Hundred`;
  const remainder = number % 100;
  return remainder ? `${hundredWord} ${formatSegment(remainder)}` : hundredWord;
}

function integerToIndianWords(number) {
  if (number === 0) {
    return "Zero";
  }

  const parts = [];
  const crore = Math.floor(number / 10000000);
  const lakh = Math.floor((number % 10000000) / 100000);
  const thousand = Math.floor((number % 100000) / 1000);
  const hundred = number % 1000;

  if (crore) {
    parts.push(`${integerToIndianWords(crore)} Crore`);
  }

  if (lakh) {
    parts.push(`${formatSegment(lakh)} Lakh`);
  }

  if (thousand) {
    parts.push(`${formatSegment(thousand)} Thousand`);
  }

  if (hundred) {
    parts.push(formatSegment(hundred));
  }

  return parts.join(" ").trim();
}

export function amountToWords(amount) {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const rupees = Math.floor(safeAmount);
  const paise = Math.round((safeAmount - rupees) * 100);
  const rupeeWords = integerToIndianWords(rupees);

  if (!paise) {
    return `Rupees ${rupeeWords} Only`;
  }

  return `Rupees ${rupeeWords} and ${integerToIndianWords(paise)} Paise Only`;
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
}

export function calculateTotals(items) {
  const normalizedItems = items.map((item, index) => {
    const quantity = Number(item.quantity) || 0;
    const amount = Number(item.amount) || 0;

    return {
      id: item.id ?? `${index}`,
      description: item.description ?? "",
      quantity,
      amount,
      lineTotal: quantity * amount,
    };
  });

  const subtotal = normalizedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const cgst = subtotal * 0.09;
  const sgst = subtotal * 0.09;
  const grandTotal = subtotal + cgst + sgst;

  return {
    items: normalizedItems,
    subtotal,
    cgst,
    sgst,
    grandTotal,
    amountInWords: amountToWords(grandTotal),
  };
}
